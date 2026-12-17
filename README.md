# url-shortener

[English](README.md) · [Українська](README.uk.md)

[![CI](https://github.com/txltedxgod/url-shortener/actions/workflows/ci.yml/badge.svg)](https://github.com/txltedxgod/url-shortener/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-3DA639.svg)

URL shortening service with click analytics, built with **FastAPI (async)**, **PostgreSQL**, **SQLAlchemy 2.0 + Alembic**, and **Redis** (caching + rate limiting). Ships with a single-page vanilla JS dashboard (dark/light theme, Chart.js) and full Docker tooling.

## Highlights

- **Focused Python codebase** — structured around `.pytest_cache/ (CACHEDIR.TAG, README.md, v)`.
- **Automated verification** — includes local checks and GitHub Actions CI.
- **HTTP API** — exposes `8` documented route(s) including `GET /health`.

---

## Architecture

```mermaid
flowchart LR
 CLI[Client / HTTP] --> API[FastAPI / App Entrypoint]
 API --> SVC[Core Logic & Storage]
```

## Project layout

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

## Quick start

```bash
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Docker Compose

```bash
docker compose up --build
```

## API endpoints

- `GET /health`
- `GET /health/ready`
- `GET /`
- `POST /shorten`
- `GET /links`
- `GET /links/{code}`
- `GET /links/{code}/analytics`
- `PATCH /links/{code}/deactivate`

## Testing

```bash
ruff check .
pytest -v tests/
```

## License

[MIT](LICENSE)
