# ProtoDesk

**Desktop prototyping with Electron frontend and Python backend**

---

## Description

ProtoDesk is a project for rapid prototyping of desktop applications. It combines:

- **Frontend with Electron + Angular/JS**: visual interface, fast UI prototyping.
- **Backend with Python**: complex logic, Python libraries, ML, computations.
- **Communication via REST API or WebSocket**: frontend talks to the Python server as a local service.

The idea is to quickly prototype the interface and logic first, then gradually move to full Python library implementation.

---

## Tech Stack

- **Frontend:** Electron, Angular (or any JS framework)
- **Backend:** Python 3.x, Flask / FastAPI / websockets
- **Communication:** REST API / WebSocket / stdin/stdout
- **Build tools:** electron-builder, PyInstaller

---

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/yourusername/ProtoDesk.git
cd ProtoDesk
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

3. Install Python dependencies:
```bash
cd backend
python -m venv venv
# Linux / macOS
source venv/bin/activate
# Windows
venv\Scripts\activate
pip install -r requirements.txt
```

4. Start Python server:
```bash
python server.py
```

5. Start Electron app:
```bash
cd ../frontend
npm start
```
> Electron UI will now communicate with the local Python server to handle data and logic.

## Next Steps

- Set up bidirectional communication via WebSocket.
- Prepare a single EXE build including both Python backend and frontend.
- Add examples of Python library usage.
