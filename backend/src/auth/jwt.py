import jwt
from datetime import datetime, timedelta

from config import settings

from auth.views import TOKEN_TYPE_FIELD, ACCESS_TOKEN_TYPE, REFRESH_TOKEN_TYPE


async def encode_jwt(payload :dict,
                    private_key: str = settings.private_key_path.read_text(),
                    algoritm : str = settings.algoritm,
                    expire_minutes: int = settings.access_token_expire_minutes,
                    expire_timedelta: timedelta | None = None):
    to_encode = payload.copy()
    now = datetime.utcnow()
    if expire_timedelta:
        expire = now + expire_timedelta
    else:
        expire = now + timedelta(minutes=expire_minutes)
    to_encode.update(exp = expire, iat = now)
    encoded = jwt.encode(to_encode, private_key, algorithm=algoritm) # кодируем jwt и возращаем его
    return encoded


# создаем jwt токены

async def create_jwt(token_type: str, # тип токена
                    token_data: dict, # содержимое токена
                    expire_minutes: int = settings.access_token_expire_minutes, # через 15 мин что бы сгорел токен
                    expire_timedelta: timedelta | None = None ): # ето точное время сгорения токена
    jwt_payload = {TOKEN_TYPE_FIELD: token_type} # тут мы добавляем тип payloadу
    jwt_payload.update(token_data) # тут мы его заполняем данными
    return await encode_jwt(payload=jwt_payload, expire_minutes=expire_minutes, expire_timedelta=expire_timedelta) # создаем токен


# создаем 
async def create_access_token(user):
    jwt_payload = {
        "sub": str(user.id),
        "email": user.email,
        "nickname": user.nickname,

    }
    return await create_jwt(ACCESS_TOKEN_TYPE, jwt_payload, expire_minutes=settings.access_token_expire_minutes)

async def create_refresh_token(user):
    jwt_payload = {
        "sub": str(user.id),
    }
    return await create_jwt(REFRESH_TOKEN_TYPE, jwt_payload, expire_timedelta=timedelta(days=settings.refresh_token_expire_days))