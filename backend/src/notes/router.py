# Подключаем роутер
from fastapi import APIRouter

from notes.views import router as notes_router

main_notes_router = APIRouter()

main_notes_router.include_router(notes_router)