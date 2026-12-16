# url-shortener

[English](README.md) · [Українська](README.uk.md)

Сервіс скорочення URL-адрес із аналітикою переходів — FastAPI (async), PostgreSQL, Redis, SQLAlchemy 2.0/Alembic та Docker. Підтримує коди Base62, кешовані редиректи, фонову аналітику, QR-коди та вебпанель зі світлою й темною темами.

## Швидкий старт

```bash
docker compose up --build
```

## Тести та лінтинг

```bash
pip install -r requirements.txt pytest ruff httpx
ruff check app tests
pytest -q
```

## Ліцензія

[MIT](LICENSE)
