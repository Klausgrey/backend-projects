# Ìwé: school management system

*Ìwé* is Yoruba for book or paper. Use the accented form in the interface; code, folders and storage keys use plain `iwe`.

Two separate apps, no shared build:

```
sms/
  backend/    Express 5 + Prisma 6 API on PostgreSQL (Neon)
  frontend/   React 19 + Vite single-page app, proxies /api to the backend
  docs/       research behind the dashboard layouts
```

## Database (Neon)

1. Create a Neon project and copy the **direct** connection string (not the `-pooler` one; Prisma migrations need a direct connection).
2. Put it in `backend/.env` as `DATABASE_URL="postgresql://…?sslmode=require"`. See `backend/.env.example` for the other keys.
3. Apply the schema and seed, from `backend/`:

```bash
cd backend
npm install
npx prisma migrate deploy
npm run seed        # super admin from SUPER_ADMIN_EMAIL / SUPER_ADMIN_PASSWORD
npm run seed:demo   # optional demo school; accounts end in @school.test, password in backend/prisma/seed-demo.js
```

## Run

Use two terminals, both starting in `sms/`:

```bash
cd backend && npm run dev                    # API on http://localhost:3000
```

```bash
cd frontend && npm install && npm run dev    # app on http://localhost:5174, proxies /api to :3000
```

For a deployed frontend, set `VITE_API_URL` to the API origin when building.

## Roles

- **Super admin**: everything an admin can do, plus add and deactivate administrators.
- **Admin**: students, teachers, courses, teacher assignments, enrolments, invoices and payments, school setup.
- **Teacher**: their courses and class lists.
- **Student**: enrol in courses offered to their department and level, see their fees.

## API additions

`GET /me`, `/me/courses` (teacher), `/me/enrollments`, `/me/available-courses`, `POST /me/enrollments`, `/me/invoices` (student),
`GET /students`, `/teachers`, `/semester`, `/enrollments`, `/invoices`, `/admins`, `/stats`,
`PATCH /enrollments/:id`, `DELETE /enrollments/:id`, `DELETE /course-teacher/:id`, `POST /invoices`, `PUT /invoices/:id/payment`, `PATCH /users/:id/status`.

## Timetable, coursework, notices and results

Added in migration `20261212120000_timetable_coursework_notices_results`: course `code` and `units`, enrolment `score`, invoice `dueDate`, payment `paidAt`, and the `Announcement`, `ClassSession` and `Assignment` tables. `npm run seed:demo` now also runs `backend/prisma/seed-extras.js` (timetable, coursework, notices, a graded 2025/2026 semester, fee due dates).

| Method | Path | Who | What |
| --- | --- | --- | --- |
| GET | `/api/public/home` | anyone | School name, public notices and semester dates for the landing page |
| GET | `/api/announcements` | signed in | Notices for your role |
| POST, DELETE | `/api/announcements[/:id]` | admin | Post or remove a notice (`audience`: ALL, STUDENTS, TEACHERS, PUBLIC) |
| GET | `/api/timetable?courseId=` | signed in | Class times |
| POST, DELETE | `/api/timetable[/:id]` | admin | Add or remove a class; refuses a room that is already booked |
| GET | `/api/me/timetable?semesterId=` | student, teacher | Your week |
| GET | `/api/me/assignments?semesterId=` | student, teacher | Coursework for your courses |
| POST, DELETE | `/api/assignments[/:id]` | teacher (own courses), admin | Set or remove coursework |
| GET | `/api/me/results` | student | Scores, grades, GPA per semester and CGPA (5-point scale) |
| PUT | `/api/enrollments/:id/score` | teacher (own courses), admin | Record a score from 0 to 100, or `null` |
| GET | `/api/dashboard?semesterId=` | admin | Everything the admin overview shows |
