from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_FILE = BASE_DIR / "data.json"


class Settings:
    APP_NAME = "Patient Management System API"
    APP_VERSION = "1.0.0"
    DEBUG = False


settings = Settings()
