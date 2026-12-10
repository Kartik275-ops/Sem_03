# Student Management

Express, EJS, and Mongoose app for managing student records in MongoDB. The browser pages and REST API read and write the same `Students` collection in `Student_DB`.

## Run locally

Requirements: Node.js and MongoDB Community Server running locally.

```bash
npm install
npm run dev
```

The app uses `mongodb://127.0.0.1:27017/Student_DB` by default. Set `MONGO_URI` to use another MongoDB connection string and `PORT` to change port 3000.

## Browser pages

- `http://localhost:3000/students` — list students
- `http://localhost:3000/students/new` — create a student
- Use Edit or Delete in the list to update or remove a record

## REST API

All API routes use JSON and identify students by `rollNo`:

| Method | Route | Action |
| --- | --- | --- |
| GET | `/api/students` | List students |
| GET | `/api/students/:rollNo` | Read one student |
| POST | `/api/students` | Create a student |
| PUT | `/api/students/:rollNo` | Update a student |
| DELETE | `/api/students/:rollNo` | Delete a student |

Example create body:

```json
{
  "rollNo": 101,
  "name": "Asha Kumar",
  "age": 20,
  "gender": "Female",
  "branch": "CSE",
  "year": 2,
  "email": "asha@example.com",
  "city": "Pune",
  "cgpa": 8.7
}
```

The Mongoose model uses the `Students` collection explicitly. `rollNo` is required and unique.
