from fastapi import HTTPException
from email_validator import validate_email
from pydantic import BaseModel, Field, field_validator
from pydantic.config import ConfigDict



class UserSchemaLogin(BaseModel):
    email: str
    password: str = Field()
    model_config = ConfigDict(extra='forbid')  # заприщает другие даные которые мы не ожидаем

    @field_validator('password')
    def password_length(cls, value):
        if len(value) < 6:
            raise HTTPException(status_code=422, detail={'detail':'Password too short', "type": "password"})
        elif len(value) > 25:
            raise HTTPException(status_code=422, detail={'detail':'Password too long', "type": "password"})
        return value
    
    @field_validator('email')
    def email_type(cls, value):
        try:
            validate_email(value, check_deliverability=False)
        except:
            raise HTTPException(status_code=422, detail={'detail':'Incorrect email', "type": "email"})
        return value

class UserSchemaRegister(UserSchemaLogin):
    nickname: str = Field()
    repeat_password: str =Field(max_length=25)

    model_config = ConfigDict(extra='forbid')  # заприщает другие даные которые мы не ожидаем

    @field_validator('nickname')
    def nickname_length(cls, value):
        if len(value) < 3:
            raise HTTPException(status_code=422, detail={'detail':'Nickname too short', "type": "nickname"})
        elif len(value) > 25:
            raise HTTPException(status_code=422, detail={'detail':'Nickname too long', "type": "nickname"})
        return value
    

    @field_validator('email')
    def email_type(cls, value):
        try:
            validate_email(value, check_deliverability=False)
        except:
            raise HTTPException(status_code=422, detail={'detail':'Incorrect email', "type": "email"})
        return value


class TokenInfo(BaseModel):
    access_token: str
    refresh_token: str | None = None
    token_type: str = "Bearer"


class ChangePasswordSchema(BaseModel):
    password: str = Field()
    new_password: str = Field()
    repeat_new_password: str =Field()

    @field_validator('new_password')
    def new_password_length(cls, value):
        if len(value) < 6:
            raise HTTPException(status_code=422, detail={'detail':'Password too short', "type": "new_password"})
        elif len(value) > 25:
            raise HTTPException(status_code=422, detail={'detail':'Password too long', "type": "new_password"})
        return value
    
    @field_validator('repeat_new_password')
    def repeat_new_password_length(cls, value):
        if len(value) < 6:
            raise HTTPException(status_code=422, detail={'detail':'Password too short', "type": "repeat_new_password"})
        elif len(value) > 25:
            raise HTTPException(status_code=422, detail={'detail':'Password too long', "type": "repeat_new_password"})
        return value
