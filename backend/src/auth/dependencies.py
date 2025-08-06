#зависимость в которой мы получаем сесию
from typing import Annotated

from sqlalchemy.ext.asyncio import AsyncAttrs, AsyncSession
from fastapi import Depends

from models import get_session

SessionDep = Annotated[AsyncSession, Depends(get_session)]
