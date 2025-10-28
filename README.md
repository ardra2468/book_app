# Book Inventory Management System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) application for managing a book inventory system.

## Features

- Create, Read, Update, and Delete books
- Search books by title or author
- Filter books by genre
- Dark mode toggle
- Responsive Material UI design
- Toast notifications for user feedback
- Display total book count and out-of-stock books

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Cors

### Frontend
- React.js
- Material UI
- Axios
- React-toastify

## Setup Instructions

1. Clone the repository
```bash
git clone <repository-url>
```

2. Install dependencies for backend
```bash
cd backend
npm install
```

3. Install dependencies for frontend
```bash
cd frontend
npm install
```

4. Start MongoDB server
Make sure MongoDB is installed and running on your system.

5. Start the backend server
```bash
cd backend
npm run dev
```

6. Start the frontend development server
```bash
cd frontend
npm start
```

The application will be available at http://localhost:3000

## API Endpoints

- GET /api/books - Get all books
- POST /api/books - Add a new book
- PUT /api/books/:id - Update a book
- DELETE /api/books/:id - Delete a book

## Environment Variables

Create a .env file in the backend directory with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/book_inventory
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request# book_app
