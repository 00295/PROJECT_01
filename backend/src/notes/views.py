import asyncio
from fastapi import APIRouter, Depends

from models import Note
from notes.schemas import UpdateNoteSchema, Notes, id_note
from notes.service import add_note, get_user_notes, delete_note_by_id, update_note_by_id
from auth.validation import get_current_auth_user

router = APIRouter()

@router.post("/write/note", tags=['note'])
async def write_note(notes: Notes, user = Depends(get_current_auth_user)):
    #добавляем заметку
    asyncio.create_task(add_note(notes.title, notes.note, user.id))
    return{"success": True}


@router.get("/user_note", tags=["note"])
async def get_note(user = Depends(get_current_auth_user)):
    # получаем заметки юзера и возращаем их
    notes = await get_user_notes(user.id)
    return notes


@router.post('/delete/note', tags=["note"])
async def delete_note(note_id: id_note):
    # удаляем заметку по айди
    asyncio.create_task(delete_note_by_id(note_id.id))
    return{"success" : True}

@router.post("/update/note", tags=["note"])
async def update_note(data: UpdateNoteSchema):
    # обновляем заметку по айди
    asyncio.create_task(update_note_by_id(data.id, data.note, data.title))
    return{"success" : True}
