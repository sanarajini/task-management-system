# Task Management API – She Builds Milestone 3

## Setup
1. Install Node.js and create a MongoDB Atlas database.
2. Copy `.env.example` to `.env` and replace `MONGO_URI` with your own MongoDB connection string.
3. Run:

```bash
npm install
npm run dev
```

Server default: `http://localhost:5000`

## Endpoints
- `GET /` – server status
- `POST /api/tasks` – create task
- `GET /api/tasks` – list tasks
- `GET /api/tasks/:id` – get one task
- `PATCH /api/tasks/:id` – update task
- `DELETE /api/tasks/:id` – delete task
- `GET /api/tasks?status=Pending` – filter by status
- `GET /api/tasks?priority=High` – filter by priority
- `GET /api/tasks?search=assignment` – search by title
- `GET /api/tasks?sort=latest` – newest first
- `GET /api/tasks/stats` – task counts

## Example POST body
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-28"
}
```
