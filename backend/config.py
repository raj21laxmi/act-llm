from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    openai_api_key: str = "sk-placeholder"
    api_base_url: str = "http://localhost:8000"
    database_url: str = "sqlite:///./dev.db"

    class Config:
        env_file = ".env"

settings = Settings()
