# Backend - Log System API

Express + MongoDB backend for log ingestion and log retrieval with filtering, sorting, and pagination.

## Features

- `POST /api/logs` for structured log ingestion
- `GET /api/logs` for retrieval with:
  - level filter: `?level=error`
  - message search: `?search=db`
  - date range: `?start=...&end=...`
  - pagination: `?page=1&limit=10`
  - sorting by timestamp: `?sort=asc|desc`
- Structured responses with `success`, `data`, and `meta`
- Health check endpoint: `GET /health`
- Request logging middleware
- Centralized error handling
- MongoDB indexes on `level`, `message`, and `timestamp`

## Tech Stack

- Node.js
- Express
- Mongoose
- MongoDB

## Project Structure

`src/modules/logs` contains route/controller/service/repository/model.

`src/utils` contains:
- input validation
- reusable query builder
- app error class

`src/middleware` contains:
- request logger
- JSON syntax error handler
- global error handler

## Environment Variables

Create/update `.env` in `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/log-system
```

## Install and Run

```bash
cd backend
npm install
npm run dev
```

For production:

```bash
npm start
```

## API Examples

### 1) Ingest a log

```bash
curl -X POST http://localhost:5000/api/logs \
  -H "Content-Type: application/json" \
  -d '{"level":"error","message":"Database connection failed","timestamp":"2026-04-24T10:20:00.000Z"}'
```

### 2) Fetch logs

```bash
curl "http://localhost:5000/api/logs?page=1&limit=10&sort=desc"
```

### 3) Fetch with filters

```bash
curl "http://localhost:5000/api/logs?level=error&search=db&start=2026-04-01T00:00:00.000Z&end=2026-04-30T23:59:59.999Z&page=1&limit=10&sort=desc"
```

## Response Format

Success response:

```json
{
  "success": true,
  "data": [],
  "meta": {
    "total": 100,
    "page": 1,
    "limit": 10
  }
}
```

Error response:

```json
{
  "success": false,
  "data": null,
  "meta": null,
  "error": {
    "message": "Validation error message"
  }
}
```
