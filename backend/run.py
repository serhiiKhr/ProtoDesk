import os 
from app import create_app
from config import config

config_name = os.environ.get("FLASK_CONFIG") or "default"
app = create_app(config[config_name])


if __name__ == "__main__":
    app.run(port=5000)