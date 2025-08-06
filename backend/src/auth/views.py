TOKEN_TYPE_FIELD = "type"
ACCESS_TOKEN_TYPE = "access"
REFRESH_TOKEN_TYPE = "refresh"
import uuid
import asyncio
from fastapi import APIRouter, HTTPException, Depends, Response, Query
from models import engine, Base
from passlib.context import CryptContext

from config import settings

from auth.schemas import UserSchemaRegister, UserSchemaLogin, TokenInfo, ChangePasswordSchema
from auth.service import get_email, add_user, change_password, get_user_by_token, change_validation
from auth.dependencies import SessionDep

from auth.jwt import create_access_token, create_refresh_token
#хеш
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


from auth.validation import validation_auth_user, get_current_auth_user, get_current_auth_user_for_refresh


from email_message.service import send_email


router = APIRouter()


@router.post('/setup', tags=['database']) # tags = список
async def setup_database():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)
    try:
        return{"success": True}
    except:
        return{"error": 'eror'}



@router.post('/register', tags=['auth'])
async def register_user(userschema: UserSchemaRegister, db_session: SessionDep):
    #проверяем не зарегестрирован ли уже пользователь
    user = await get_email(db_session, userschema.email)
    # создаем токен для подтверждения
    token = str(uuid.uuid4())
    # если мы нашли пользователя то даем ошибку
    if user and user.verification == True:
        raise HTTPException(status_code=409, detail={"detail": 'A user with this email already exists', "type":"email"})
    elif user and user.verification == False:
        # если пользователь есть в базе но не подвержен email то мы отправляем письмо еще раз
        asyncio.create_task(send_email(userschema.email, token))
    elif userschema.password == userschema.repeat_password:
        # если нету юзера и пароли совпвадают то мы хешиуем пароль
        password = pwd_context.hash(userschema.password).encode('utf-8')
        # потом добавляем юзера и отправляем письмо для подтвержения
        asyncio.create_task(add_user(userschema.email, userschema.nickname, password, verification=False, token=token))
        asyncio.create_task(send_email(userschema.email, token))
        return{'success': True, 'msg': 'Email Validation'}
    else: # если пароли не совпадают то выдаем ошибку
        raise HTTPException(status_code=400, detail={"detail": 'Incorrect repeated password', "type":"repeat_password"})


@router.post('/login', tags=['auth'])
async def login_user(userschema: UserSchemaLogin, db_session: SessionDep, response: Response):
    # проверяем даные пользователя
    user = await validation_auth_user(userschema, db_session)
    # создаем токены
    success_token = await create_access_token(user)
    refresh_token = await create_refresh_token(user)

    # и добавляем токены в куку
    response.set_cookie(key=ACCESS_TOKEN_TYPE, value=success_token, httponly=True, max_age=60*settings.access_token_expire_minutes,samesite="none", secure=True)
    response.set_cookie(key=REFRESH_TOKEN_TYPE, value=refresh_token, httponly=True, max_age=60*60*24*settings.refresh_token_expire_days,samesite="none", secure=True)

    return {"success": True}
    
@router.get("/user/me", tags=['auth'])
async def user_check_self_info(user = Depends(get_current_auth_user)):
    return {
        "nickname": user.nickname,
        "email": user.email,
        "id": user.id
    }


@router.post("/refresh", tags=['auth'], response_model_exclude_none=True)
async def auth_refresh_jwt(response: Response, user = Depends(get_current_auth_user_for_refresh)):
    # если есть рефреш токен то создаем access_token
    access_token = await create_access_token(user)

    response.set_cookie(key=ACCESS_TOKEN_TYPE, value=access_token, httponly=True, max_age=60*settings.access_token_expire_minutes,samesite="none", secure=True)
    return TokenInfo(
        access_token=access_token,
    )

@router.get("/create/user")
async def create_user(response: Response, token: str = Query(...)):
    user = await get_user_by_token(token) # получаем пользователя по токену
    if not user:
        HTTPException(status_code=401, detail="Unauthorized")
    asyncio.create_task(change_validation(user.email)) # делаем изменение в бд
    # создаем токены и куки
    success_token = await create_access_token(user) 
    refresh_token = await create_refresh_token(user)
    response.set_cookie(key=ACCESS_TOKEN_TYPE, value=success_token, httponly=True, max_age=60*settings.access_token_expire_minutes,samesite="none", secure=True)
    response.set_cookie(key=REFRESH_TOKEN_TYPE, value=refresh_token, httponly=True, max_age=60*60*24*settings.refresh_token_expire_days,samesite="none", secure=True)

    return{'success': True, 'msg': 'Email Validation'}


@router.post("/change/password", tags=['auth'])
async def change_passwords(changepassword: ChangePasswordSchema, db_session: SessionDep, user_jwt = Depends(get_current_auth_user)):
    user = await get_email(db_session, user_jwt.email) # получаем юзера

    # Если мы нашли юзера и его пароль правильный
    if user and pwd_context.verify(changepassword.password, user.password):
        # проверяем  если новый пароль прошол проверку и он не совпадает со старым
        if changepassword.new_password == changepassword.repeat_new_password and changepassword.new_password != changepassword.password:
            # хешим пароль
            new_password = pwd_context.hash(changepassword.new_password).encode('utf-8')
            # и принимаем изменение в бд
            asyncio.create_task(change_password(new_password, user_jwt.email))
        elif changepassword.new_password == changepassword.password:
            raise HTTPException(status_code=400, detail={"detail": 'The new password is the same as the old one', "type":"new_password"})
        else:
            raise HTTPException(status_code=400, detail={"detail": 'Incorrect repeat new password', "type":"repeat_new_password"})
    else:
        raise HTTPException(status_code=400, detail={"detail": 'Incorrect password', "type":"password"})


# ручка для удаление куки
@router.get("/delete/cookies", tags=['auth'])
async def delete_cookies(response: Response):
    response.delete_cookie(key=ACCESS_TOKEN_TYPE)
    response.delete_cookie(key=REFRESH_TOKEN_TYPE)
    return {"success": True}