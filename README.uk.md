# url-shortener

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/url-shortener/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/url-shortener/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-3DA639.svg)

Сервіс скорочення URL-адрес із аналітикою переходів — FastAPI (async), PostgreSQL, Redis, SQLAlchemy 2.0/Alembic та Docker. Підтримує коди Base62, кешовані редиректи, фонову аналітику, QR-коди та вебпанель зі світлою й темною темами.

## Ключові особливості

- **Чітка структура на Python** — основні компоненти зосереджені в `.pytest_cache/ (CACHEDIR.TAG, README.md, v)`.
- **Автоматична перевірка** — локальні тести та GitHub Actions CI.
- **HTTP API** — надає `8` маршрутів, зокрема `GET /health`.

---

## Архітектура

```mermaid
flowchart LR
    CLI[Клієнт / HTTP] --> API[FastAPI / Точка входу]
    API --> SVC[Основна логіка та сховище]
```

## Структура проєкту

```text
.pytest_cache/ (CACHEDIR.TAG, README.md, v)
.ruff_cache/ (0.17.5, CACHEDIR.TAG)
CHANGELOG.md
CONTRIBUTING.md
Dockerfile
Makefile
SECURITY.md
alembic/ (env.py, script.py.mako, versions)
alembic.ini
app/ (__init__.py, api, config.py, core...)
docker-compose.yml
pyproject.toml
requirements.txt
scripts/ (__init__.py, entrypoint.sh, seed.py)
```

## Швидкий старт

```bash
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Docker Compose

```bash
docker compose up --build
```

## Ендпоїнти API

- `GET /health`
- `GET /health/ready`
- `GET /`
- `POST /shorten`
- `GET /links`
- `GET /links/{code}`
- `GET /links/{code}/analytics`
- `PATCH /links/{code}/deactivate`

## Тестування

```bash
ruff check .
pytest -v tests/
```

## Ліцензія

[MIT](LICENSE)
