# Trident Video Analytics Backend

## Setup

```bash
pip install -r requirements.txt
```

## Configure MongoDB

Set environment variable:
```bash
export MONGODB_URL=mongodb://localhost:27017
```

## Seed Database

```bash
python -m app.seed.seeder
```

## Run

```bash
uvicorn app.main:app --reload --port 8000
```

## API Docs

Visit http://localhost:8000/docs
