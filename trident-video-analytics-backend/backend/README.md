# Trident Video Analytics — Backend

## Setup

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env       # Edit MONGODB_URL if needed
```

## Seed Database

```bash
python -m app.seed.seeder
```

## Run

```bash
uvicorn app.main:app --reload --port 8000
```

Swagger docs: http://localhost:8000/docs

## Default Login

- Email: admin@trident.com
- Password: admin123
