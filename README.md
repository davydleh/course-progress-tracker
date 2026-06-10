# Course Progress Tracker

A simple full-stack application for tracking progress in courses and managing lessons.

---

## Tech Stack

- **Frontend**: React (Vite), JavaScript, HTML5, CSS3.
- **Backend**: Node.js, Express.
- **Database**: SQLite (managed via `sqlite` and `sqlite3` packages).
- **Containerization**: Docker, Docker Compose.

---

## Database Schema

The application uses an **SQLite** database stored in a local file at `backend/courses.db`. Upon application startup, two tables are automatically initialized:

1. **`courses`**:
   - `id` (INTEGER, PRIMARY KEY, AUTOINCREMENT)
   - `title` (TEXT, NOT NULL)
   - `description` (TEXT)
   - `created_at` (DATETIME, DEFAULT CURRENT_TIMESTAMP)

2. **`lessons`**:
   - `id` (INTEGER, PRIMARY KEY, AUTOINCREMENT)
   - `course_id` (INTEGER, FOREIGN KEY with ON DELETE CASCADE)
   - `title` (TEXT, NOT NULL)
   - `is_completed` (INTEGER, 0 or 1 mapping to false/true)
   - `created_at` (DATETIME, DEFAULT CURRENT_TIMESTAMP)

---

## API Endpoints

### Courses
- `GET    /courses` — Get all courses (includes computed counts of total and completed lessons for progress tracking).
- `POST   /courses` — Create a new course (`title` is required).
- `DELETE /courses/:id` — Delete a course and all associated lessons (cascading).

### Lessons
- `GET    /courses/:courseId/lessons` — Get all lessons for a specific course.
- `POST   /courses/:courseId/lessons` — Add a new lesson to a specific course.
- `PATCH  /lessons/:id` — Toggle the completion status of a lesson (`isCompleted` must be a boolean).
- `DELETE /lessons/:id` — Delete a specific lesson.

---

## How to Run the Project

### Option 1: Via Docker Compose (Recommended)

Ensure Docker Desktop is installed and running on your system. Navigate to the root directory of the project and run:

```bash
docker compose up --build
```

### Option 2: Manually (Not Recommended)

#### Backend

```bash
cd backend
npm install
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
```


```md
## AI Usage Report

- AI tool used: Gemini 3.5 Flash  
- What I used AI for: Creating a new project structure, understanding the logic of the program, writing code, debugging, and testing.
- 2–3 example prompts: 
    1. Create a file system for a full-stack application with React and Node.js, using Docker for containerization. The application should have a simple API for managing courses and lessons.
    2. Create .gitignore for this project.
    3. Create a Dockerfile and docker-compose.yml for this project.
- What I changed manually: fixes some issues with application start.
- What was difficult: install Docker on PC due system requeirements issues. Needs to be tested additionaly.
```