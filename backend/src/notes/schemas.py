from fastapi import HTTPException
from pydantic import BaseModel, EmailStr, Field, field_validator
from pydantic.config import ConfigDict


class Notes(BaseModel):
    title: str
    note: str

    @field_validator('title')
    def title_lenght(cls, value):
        if len(value) == 0:
            raise HTTPException(status_code=400, detail={'detail':'Title cant be empty', "type": "title"})
        elif len(value) > 100:
            raise HTTPException(status_code=400, detail={'detail':'Title too long max-lenght 100', "type": "title"})
        return value
    
    @field_validator('note')
    def note_lenght(cls, value):
        if len(value) == 0:
            raise HTTPException(status_code=400, detail={'detail':'Note cant be empty', "type": "note"})
        elif len(value) > 1000:
            raise HTTPException(status_code=400, detail={'detail':'Note too long max-lenght 1000', "type": "note"})
        return value


class id_note(BaseModel):
    id: int


class UpdateNoteSchema(BaseModel):
    id: int
    title: str
    note: str
    
    @field_validator('title')
    def title_lenght(cls, value):
        if len(value) == 0:
            raise HTTPException(status_code=400, detail={'detail':'Title cant be empty', "type": "title"})
        elif len(value) > 100:
            raise HTTPException(status_code=400, detail={'detail':'Title too long max-lenght 100', "type": "title"})
        return value
    
    @field_validator('note')
    def note_lenght(cls, value):
        if len(value) == 0:
            raise HTTPException(status_code=400, detail={'detail':'Note cant be empty', "type": "note"})
        elif len(value) > 1000:
            raise HTTPException(status_code=400, detail={'detail':'Note too long max-lenght 1000', "type": "note"})
        return value