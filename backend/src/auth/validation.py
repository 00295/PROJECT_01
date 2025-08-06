from fastapi import HTTPException, Depends, Request
from jwt.exceptions import InvalidTokenError

from auth.views import pwd_context, TOKEN_TYPE_FIELD, ACCESS_TOKEN_TYPE, REFRESH_TOKEN_TYPE
from auth.schemas import UserSchemaLogin
from auth.service import get_email
from auth.dependencies import SessionDep

from auth.service import decode_jwt, get_user_by_id


async def validation_auth_user(userschema: UserSchemaLogin, db_session: SessionDep):
    # Проверяем есть ли такой пользователь в бд
    user = await get_email(db_session, userschema.email)
    # если есть и он верефицирован то мы его возращаем, иначе возращаем ошибку
    if user and pwd_context.verify(userschema.password, user.password) and user.verification == True:
        return user
    else:
        raise HTTPException(status_code=400, detail={'detail':'Incorrect email or password', "type": "email"})
    


async def get_current_token_payload(request: Request, token_type):
    # забираем с куки токен
    token = request.cookies.get(token_type)
    if not token:
        raise HTTPException(status_code=401, detail="No token")
    try:
        #получаем инфу с декодированого jwt
        payload = await decode_jwt(token)
    except InvalidTokenError:
        raise HTTPException(status_code=401, detail='token invalid')
    return payload
    

#Проверяем совпадают ли типы jwt токенов
async def validation_token_type(payload, token_type):
    current_token_type = payload.get(TOKEN_TYPE_FIELD)
    if current_token_type == token_type:
        return True
    raise HTTPException(status_code=401, detail=f"invalid token type {current_token_type!r} expented {token_type}")


class get_auth_user_from_token_of_type:
    def __init__(self, token_type):
        self.token_type = token_type

    # Получаем payload
    async def get_payload(self, request: Request):
        return await get_current_token_payload(request, self.token_type)
    
    async def __call__(self, db_session: SessionDep, request: Request):
        payload = await self.get_payload(request=request)
        await validation_token_type(payload, self.token_type)
        # получаем id пользователя
        user_id = int(payload.get("sub"))
        # и получаем самого пользователя по айди
        user = await get_user_by_id(db_session, user_id)
        if not user:
            raise HTTPException(status_code=401, detail='token invalid')
        return user


# создаем екзапляры класа
get_current_auth_user = get_auth_user_from_token_of_type(ACCESS_TOKEN_TYPE)
get_current_auth_user_for_refresh = get_auth_user_from_token_of_type(REFRESH_TOKEN_TYPE)