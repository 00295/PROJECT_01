from fastapi import FastAPI
from dotenv import load_dotenv
# загружаем env
load_dotenv()
import uvicorn
from fastapi.middleware.cors import CORSMiddleware

from auth.router import main_router
from notes.router import main_notes_router

app = FastAPI()

#CORS
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# подключаем роутеры
app.include_router(main_router)
app.include_router(main_notes_router)


# запуск
if __name__ == "__main__":
    uvicorn.run("main:app", port=8000, reload=True, host='0.0.0.0')
