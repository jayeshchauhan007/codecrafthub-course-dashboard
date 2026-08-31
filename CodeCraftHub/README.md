# CodeCraftHub

A personal learning goal tracker API. CodeCraftHub lets developers keep track of courses they want to learn, along with a target date and progress status. It's built with Node.js and Express, and stores everything in a plain JSON text file, no database and no authentication required. It's a great project for learning REST API basics.

## Features

- Full CRUD REST API for courses (create, read, update, delete)
- Data stored in a simple `courses.json` text file
- Auto-incrementing numeric course IDs starting at 1
- Auto-generated `created_at` timestamp on each course
- Input validation for required fields, date format, and status values
- Clear error responses with proper HTTP status codes
- `courses.json` is created automatically if it doesn't exist
- No database or authentication to set up

## Project structure

The app is organized into layers so each file has one job:

```
CodeCraftHub/
├── app.js                          # entry point: sets up Express, starts the server
├── routes/
│   └── courses.js                  # maps URLs to controller functions
├── controllers/
│   └── coursesController.js        # request-handling logic for each endpoint
├── data/
│   └── store.js                    # reads/writes the JSON file (data layer)
├── utils/
│   └── validation.js               # validation rules + id generation
├── courses.json                    # the JSON "database" (auto-created)
├── package.json
└── README.md
```

## The course model

Each course has the following fields:

| Field | Type | Notes |
|-------|------|-------|
| `id` | number | Auto-generated, starts at 1 |
| `name` | string | Required |
| `description` | string | Required |
| `target_date` | string | Required, format `YYYY-MM-DD` |
| `status` | string | Required, one of `Not Started`, `In Progress`, `Completed` |
| `created_at` | string | Auto-generated ISO timestamp |

## Installation

You'll need [Node.js](https://nodejs.org/) installed (which includes npm).

```bash
# 1. Go into the project folder
cd CodeCraftHub

# 2. Install dependencies (Express)
npm install
```

## Running the application

```bash
npm start
```

You should see:

```
CodeCraftHub running at http://localhost:5000
```

The server runs on **port 5000**. Leave the terminal open while you use the API.

## API endpoint documentation

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | Get all courses |
| GET | `/api/courses/:id` | Get a specific course |
| POST | `/api/courses` | Add a new course |
| PUT | `/api/courses/:id` | Update a course |
| DELETE | `/api/courses/:id` | Delete a course |

### Create a course — `POST /api/courses`

All fields are required.

Request:

```bash
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Learn Express",
    "description": "REST API basics",
    "target_date": "2026-12-31",
    "status": "In Progress"
  }'
```

Response `201 Created`:

```json
{
  "id": 1,
  "name": "Learn Express",
  "description": "REST API basics",
  "target_date": "2026-12-31",
  "status": "In Progress",
  "created_at": "2026-08-31T04:18:23.304Z"
}
```

### Get all courses — `GET /api/courses`

```bash
curl http://localhost:5000/api/courses
```

Response `200 OK`:

```json
[
  {
    "id": 1,
    "name": "Learn Express",
    "description": "REST API basics",
    "target_date": "2026-12-31",
    "status": "In Progress",
    "created_at": "2026-08-31T04:18:23.304Z"
  }
]
```

### Get one course — `GET /api/courses/:id`

```bash
curl http://localhost:5000/api/courses/1
```

Response `200 OK`:

```json
{
  "id": 1,
  "name": "Learn Express",
  "description": "REST API basics",
  "target_date": "2026-12-31",
  "status": "In Progress",
  "created_at": "2026-08-31T04:18:23.304Z"
}
```

If the id doesn't exist, you get `404 Not Found`:

```json
{ "error": "Course not found" }
```

### Update a course — `PUT /api/courses/:id`

You can send just the fields you want to change (partial updates are allowed). `id` and `created_at` are never changed.

```bash
curl -X PUT http://localhost:5000/api/courses/1 \
  -H "Content-Type: application/json" \
  -d '{ "status": "Completed" }'
```

Response `200 OK`:

```json
{
  "id": 1,
  "name": "Learn Express",
  "description": "REST API basics",
  "target_date": "2026-12-31",
  "status": "Completed",
  "created_at": "2026-08-31T04:18:23.304Z"
}
```

### Delete a course — `DELETE /api/courses/:id`

```bash
curl -X DELETE http://localhost:5000/api/courses/1
```

Response `200 OK`:

```json
{
  "message": "Course deleted",
  "course": {
    "id": 1,
    "name": "Learn Express",
    "description": "REST API basics",
    "target_date": "2026-12-31",
    "status": "Completed",
    "created_at": "2026-08-31T04:18:23.304Z"
  }
}
```

### Error responses

The API returns clear errors with the right status code:

| Status | When it happens | Example body |
|--------|-----------------|--------------|
| `400 Bad Request` | A required field is missing | `{ "error": "'description' is required" }` |
| `400 Bad Request` | `target_date` isn't `YYYY-MM-DD` | `{ "error": "'target_date' must be in YYYY-MM-DD format" }` |
| `400 Bad Request` | `status` is not an allowed value | `{ "error": "'status' must be one of: Not Started, In Progress, Completed" }` |
| `404 Not Found` | Course id doesn't exist | `{ "error": "Course not found" }` |
| `500 Internal Server Error` | File read/write failed | `{ "error": "Failed to save course", "details": "..." }` |

## Troubleshooting

**`Error: Cannot find module 'express'`**
Dependencies aren't installed. Run `npm install` inside the `CodeCraftHub` folder.

**`Error: listen EADDRINUSE: address already in use :::5000`**
Another process is already using port 5000. Either stop that process, or find and kill it:

```bash
# Find the process using port 5000
lsof -i :5000
# Then stop it with its PID
kill <PID>
```

**`npm start` does nothing / "Missing script: start"**
Make sure you're in the `CodeCraftHub` folder (the one containing `package.json`) when you run the command.

**Changes don't show up after editing the code**
Node doesn't auto-reload. Stop the server with `Ctrl + C` and run `npm start` again. (Optional: install `nodemon` for auto-reload during development.)

**`400` error when creating a course**
Check that you're sending all required fields (`name`, `description`, `target_date`, `status`), that `target_date` is in `YYYY-MM-DD` format, and that `status` is exactly one of the allowed values. Also confirm you sent the `Content-Type: application/json` header.

**Getting HTML or "Unexpected token" errors from curl**
Make sure the JSON in your `-d` payload is valid (matching quotes and braces) and that you included `-H "Content-Type: application/json"`.

**`courses.json` got messy or corrupted**
You can safely reset it by replacing its contents with an empty array:

```bash
echo "[]" > courses.json
```
