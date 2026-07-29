# AS1 Task Manager API

A small CRUD API for managing a to-do list, built with Express.js as part of the FlyRank Backend AI Engineering track (W2 · A1).

## What this is

A REST API with full CRUD operations (Create, Read, Update, Delete) on an in-memory task list. Includes interactive API docs via Swagger UI.

## Requirements

- Node.js 18+

## Setup & Run

```bash
npm install
node index.js
```

Server starts on `http://localhost:3000`.

## Endpoints

| Method | Path          | Description                |
|--------|---------------|----------------------------|
| GET    | /             | API description            |
| GET    | /health       | Health check                |
| GET    | /tasks        | List all tasks              |
| GET    | /tasks/:id    | Get a single task by ID      |
| POST   | /tasks        | Create a new task            |
| PUT    | /tasks/:id    | Update a task by ID          |
| DELETE | /tasks/:id    | Delete a task by ID          |
| GET    | /docs         | Swagger UI (interactive docs)|

## Example request

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy milk"}'
```

```bash
{
  "id": 4,
  "title": "hey",
  "done": false
}
```

## Swagger UI

Interactive docs available at `http://localhost:3000/docs`.

![Swagger UI screenshot](./screenshot.png)

## Notes

- Data is stored in memory only — restarting the server resets tasks to the default seed list. No database is used yet (planned for a later assignment).
- Validation: `title` is required and cannot be empty on create/update; returns `400` if missing.