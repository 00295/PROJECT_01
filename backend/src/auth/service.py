import jwt
import bcrypt
from sqlalchemy import select, delete, update

from models import User
from models import async_session
from config import settings

async def get_email(db_session, email: str):
    async with db_session as session:
        stmt = select(User).where(User.email == email) #тут мы смотрим нет ли в таблице юзеров юзер с таким же email
        result = await session.execute(stmt) #запрос в базу
        user = result.scalar_one_or_none()  # возращает один скаляр иле ничего
        return user
    

async def add_user(email: str, nickname: str, password: str, verification: bool, token: str | bytes):
    async with async_session() as session:
        new_user = User(email=email, nickname=nickname, password=password, verification=verification, token=token) # создаем нового пользователя
        session.add(new_user) # и сохраняем в бд
        await session.commit()

async def change_password(password: bytes, email: str):
    async with async_session() as session:
        stmt = (
            update(User)
            .where(User.email == email) # находим пользователя по почте
            .values(password = password) # и меняем пароль у пользователя
            )
        await session.execute(stmt)
        await session.commit()

async def get_user_by_id(db_session, id: int):
    async with db_session as session:
        stmt = select(User).where(User.id == id) # ищем пользователя с темжже айди
        result = await session.execute(stmt) #запрос в базу
        user = result.scalar_one_or_none()  # возращает один скаляр иле ничего
        return user

async def decode_jwt(token: str | bytes, public_key: str = settings.public_key_path.read_text(), algoritm : str = settings.algoritm):
    decoded = jwt.decode(token, public_key, algorithms=[algoritm]) # Декодируем jwt
    return decoded

async def get_user_by_token(token: str | bytes):
    async with async_session() as session:
        stmt = select(User).where(User.token == token) # ищем пользователя с темжже токеном
        result = await session.execute(stmt) #запрос в базу
        user = result.scalar_one_or_none()  # возращает один скаляр иле ничего
        return user
    
async def change_validation(email: str):
    async with async_session() as session:
        stmt = (
            update(User)
            .where(User.email == email) # ищем пользователя по емайл
            .values(verification = True) # и меняем тому кого нашли валидатион на тру
            .values(token = None) 
            )
        await session.execute(stmt)
        await session.commit()

 