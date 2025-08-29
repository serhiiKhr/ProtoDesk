import os

class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY")
    CORS_HEADERS = "Content-Type"
    
class DevelopmentConfig(Config):
    DEBUG = True
    FLASK_ENV = "development"
    
config = {
    "development": DevelopmentConfig,
    "default": DevelopmentConfig
}