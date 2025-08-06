from pathlib import Path
from pydantic import BaseModel
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).parent

class Settings(BaseSettings):
    private_key_path: Path = BASE_DIR / 'certc' / 'private.pem'
    public_key_path: Path = BASE_DIR / 'certc' / 'public.pem'
    algoritm: str = "RS256"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 1

settings = Settings()