from sqlalchemy.orm import DeclarativeBase, sessionmaker
from sqlalchemy.ext.asyncio import AsyncAttrs, create_async_engine, AsyncSession

from sqlalchemy.orm import mapped_column, Mapped, relationship
from sqlalchemy import String, ForeignKey, MetaData

import os
from dotenv import load_dotenv
load_dotenv()


DATABASE_URL =os.getenv("APP_CONFIG__DB__URL")

engine = create_async_engine(DATABASE_URL, echo=False)
async_session = sessionmaker(engine, expire_on_commit=False, class_ = AsyncSession)

#получаем сесию
async def get_session():
    print(2)
    async with async_session() as session:
        yield session


class Base(DeclarativeBase, AsyncAttrs):
    metadata = MetaData(naming_convention={
        "ix": "ix_%(column_0_label)s",
        "uq": "uq_%(table_name)s_%(column_0_N_name)s",
        "ck": "ck_%(table_name)s_%(constraint_name)s",                      # Штука для коректной роботы миграции
        "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
        "pk": "pk_%(table_name)s"
    })
    def __repr__(self):
        cols = []
        for col in self.__table__.columns.keys():
            cols.append(f"{col}={getattr(self, col)}")              #Штука для красивого вывода в консоль
        return f"<{self.__class__.__name__} {",".join(cols)}>"
    

# Создаем бд для юзера    
class User(Base):
    __tablename__ = 'users'
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column()
    nickname: Mapped[str] = mapped_column(String(25))
    password: Mapped[bytes] = mapped_column()
    notes: Mapped[list["Note"] | None] = relationship(back_populates="username") # заметки пользователя
    verification: Mapped[bool] = mapped_column() # верифицирован ли он 
    token: Mapped[str | None] = mapped_column() # токен верификации (не доделано)

#Бд для заметок
class Note(Base):
    __tablename__ = 'notes'
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    title: Mapped[str] = mapped_column()
    note: Mapped[str] = mapped_column()
    username: Mapped["User"] = relationship(back_populates="notes")
