from flask import Flask
from flask_cors import CORS
from .routes import api

def create_app(config_name):
    app = Flask(__name__)
    app.config.from_object(config_name)
    
    CORS(app)
    
    app.register_blueprint(api, url_prefix="/api")
    
    return app


    
    