# Netflix-Style Movie App

A Netflix-inspired frontend built with React + Vite, featuring authentication and OMDb API integration.

## Tech Stack

- **React** (Vite)
- **React Router DOM**
- **Axios**
- Modern CSS (no Bootstrap)

## Features

- **Authentication**: Login & Signup with form validation (email format, password min 6 chars)
- **Protected Routes**: Home requires login; redirects to Login when unauthorized
- **Movie Search**: Search movies via OMDb API
- **Movie Details Modal**: View full plot, rating, actors, genre on card click
- **Responsive Design**: Works on mobile and desktop
- **Dark Netflix Theme**: #e50914 red accent, black background

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Project Structure

```
src/
├── api/           # OMDb API integration
├── components/    # Navbar, MovieCard, MovieRow, ProtectedRoute, Spinner, MovieDetailsModal
├── context/       # AuthContext
├── pages/         # Login, Signup, Home
├── App.jsx
└── main.jsx
```

## Usage

1. **Sign up** with name, email, and password (min 6 chars)
2. **Sign in** with your credentials
3. **Search** for movies (default: "avengers")
4. **Click** a movie card to view details in a modal
5. **Logout** from the navbar
