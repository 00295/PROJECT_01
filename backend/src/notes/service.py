from sqlalchemy import select, delete, update

from models import async_session

from models import Note



async def add_note(title: str, note: str, user_id: int):
    async with async_session() as session:
        new_note = Note(user_id=user_id, title=title, note=note) # создаем заметку
        session.add(new_note) # и добавляем в бд
        await session.commit()


async def get_user_notes(user_id: int):
    async with async_session() as session:
        stmt = select(Note).where(Note.user_id == user_id) # ищем заметку по рользователю
        result = await session.execute(stmt)
        notes = result.scalars().all() # возращаем все подходящие заметки
        return notes
    
async def delete_note_by_id(note_id: int):
    async with async_session() as session:
        result = await session.execute(select(Note).where(Note.id == note_id)) # получаем заметку по айди
        note = result.scalar_one_or_none() # возращаем скаляр или ничего
        if note:
            await session.delete(note) # если есть заметка то удаляем ее
            await session.commit()


async def update_note_by_id(note_id: int, note: str, title: str):
    async with async_session() as session:
        stmt = (
            update(Note)
            .where(Note.id == note_id) # ищем заметку по айди
            .values(title = title, note = note) # и меняем в ней информацию
            )
        await session.execute(stmt)
        await session.commit()

