# WabiSkills Express.js Challenge

A RESTful API built with Express.js as part of the WabiSkills 8th Round bootcamp challenge. Implements routing, route parameters, query parameters, middleware, and full CRUD operations, organized using an MVC-style folder structure (routes → controllers).

## Features

- Basic and multiple GET routes
- Route parameters (`/student/:id`)
- Query parameters (`/add?a=15&b=25`)
- POST request handling with JSON body parsing
- Custom logging middleware (logs method + URL for every request)
- Full CRUD API for **Students**
- Full CRUD API for **Books**
- Custom 404 error handling
- Routes and business logic separated into `routes/` and `controllers/`

## Tech Stack

- Node.js
- Express.js

## Project Structure

```
wabiskills-express-challenge/
│
├── app.js
├── package.json
├── routes/
│   ├── studentRoutes.js
│   └── bookRoutes.js
├── controllers/
│   ├── studentController.js
│   └── bookController.js
└── middleware/
    └── logger.js
```

## Getting Started

```bash
git clone https://github.com/negi-kena/wabiskills-express-challenge.git
cd wabiskills-express-challenge
npm install
node app.js
```

Server runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Welcome message |
| GET | `/about` | About page |
| GET | `/contact` | Contact page |
| GET | `/services` | Services page |
| GET | `/student/:id` | Returns the given student ID |
| GET | `/add?a=&b=` | Returns the sum of two query values as JSON |
| POST | `/register` | Accepts `{ name, email }`, returns a success message |
| GET | `/students` | List all students |
| POST | `/students` | Add a new student — body: `{ name }` |
| DELETE | `/students/:id` | Delete a student by ID |
| GET | `/books` | List all books |
| POST | `/books` | Add a new book — body: `{ title, author }` |
| PUT | `/books/:id` | Update a book — body: `{ title, author }` |
| DELETE | `/books/:id` | Delete a book by ID |
| * | any unmatched route | Returns `{ "message": "Page Not Found" }` with 404 status |

## Testing

All endpoints were tested using Postman.

## Author

Built as part of the WabiSkills bootcamp coding challenge.