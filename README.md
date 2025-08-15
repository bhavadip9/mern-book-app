# MERN Book Management App

A full-stack web application for managing your book collection with user authentication and CRUD operations.

## Features

### Authentication
- User registration with email validation
- Secure login with JWT tokens
- Password hashing with bcrypt
- Protected routes

### Book Management
- Add new books with details:
  - Name (required)
  - Release date (required)
  - Description (required)
  - Author (optional)
  - Genre (optional)
  - Pages (optional)
- View all your books in a responsive card layout
- Edit existing book details
- Delete books with confirmation
- User-specific book collections (users only see their own books)

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **Tailwind CSS** - Utility-first CSS framework

## Prerequisites

Before running this application, make sure you have:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Git** (optional) - For cloning the repository

## Installation & Setup

### 1. Database Setup
First, make sure MongoDB is running on your system:

```bash
# If using local MongoDB, start the service
# Windows (if installed as service): MongoDB should start automatically
# Or start manually: mongod

# If using MongoDB Atlas, get your connection string
```

### 2. Backend Setup

1. Open a terminal and navigate to the backend directory:
```bash
cd mern-book-app/backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
- Open the `.env` file in the backend directory
- Update the MongoDB connection string if needed:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-book-app
JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
JWT_EXPIRE=30d
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd mern-book-app/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

## Usage

### Getting Started

1. **Register a new account:**
   - Go to `http://localhost:3000`
   - Click "Register here" if you don't have an account
   - Fill in your name, email, and password (minimum 6 characters)
   - Submit the form

2. **Login:**
   - Use your email and password to login
   - You'll be redirected to the dashboard

3. **Add your first book:**
   - Click the "Add New Book" button
   - Fill in the book details:
     - **Name**: The book title (required)
     - **Release Date**: Publication date (required)
     - **Description**: Brief description (required)
     - **Author**: Author name (optional)
     - **Genre**: Book genre (optional)
     - **Pages**: Number of pages (optional)
   - Click "Add Book"

4. **Manage your books:**
   - View all your books in the card layout
   - **Edit**: Click the green "Edit" button to modify book details
   - **Delete**: Click the red "Delete" button to remove a book (with confirmation)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Books
- `GET /api/books` - Get all user's books (protected)
- `GET /api/books/:id` - Get single book (protected)
- `POST /api/books` - Create new book (protected)
- `PUT /api/books/:id` - Update book (protected)
- `DELETE /api/books/:id` - Delete book (protected)

## Project Structure

```
mern-book-app/
├── backend/
│   ├── config/
│   │   └── database.js          # Database connection
│   ├── middleware/
│   │   ├── auth.js              # Authentication middleware
│   │   └── errorHandler.js     # Error handling
│   ├── models/
│   │   ├── User.js              # User model
│   │   └── Book.js              # Book model
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   └── books.js             # Book CRUD routes
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── server.js                # Main server file
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation component
│   │   │   └── PrivateRoute.js  # Route protection
│   │   ├── context/
│   │   │   └── AuthContext.js   # Authentication context
│   │   ├── pages/
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Register.js      # Registration page
│   │   │   └── Dashboard.js     # Main dashboard
│   │   ├── services/
│   │   │   └── api.js           # API service
│   │   ├── App.js               # Main app component
│   │   └── index.js             # React entry point
│   └── package.json
└── README.md
```

## Features Explanation

### Security Features
- **Password Hashing**: All passwords are hashed using bcrypt before storing
- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: API endpoints and frontend routes are protected
- **Input Validation**: Server-side validation for all inputs
- **User Isolation**: Users can only see and manage their own books

### User Experience
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Form Validation**: Client and server-side validation with error messages
- **Loading States**: Visual feedback during API calls
- **Confirmation Dialogs**: Prevent accidental deletions
- **Auto-redirect**: Automatic navigation based on authentication state

## Troubleshooting

### Common Issues

1. **"Cannot connect to MongoDB"**
   - Make sure MongoDB is running on your system
   - Check the connection string in `.env`
   - If using MongoDB Atlas, ensure your IP is whitelisted

2. **"Port 5000 already in use"**
   - Change the PORT in the backend `.env` file
   - Update the API URL in frontend if needed

3. **"Network Error" when logging in**
   - Ensure the backend server is running on port 5000
   - Check if the proxy setting in frontend `package.json` is correct

4. **Frontend not loading**
   - Make sure you ran `npm install` in the frontend directory
   - Check if port 3000 is available

### Development Tips
- Use `npm run dev` for backend development (auto-restart with nodemon)
- Keep both backend and frontend terminals open during development
- Check browser developer tools for frontend errors
- Check backend terminal for server errors

## Next Steps

Potential enhancements you could add:
- Book cover image upload
- Advanced search and filtering
- Book categories/tags
- Reading status (read, currently reading, want to read)
- Book ratings and reviews
- Import books from external APIs
- Export book list to CSV/PDF
- Dark mode toggle
- Email verification for registration

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).
