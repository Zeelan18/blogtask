# Blog Platform with Comments

A simple full-stack blog platform built with React + Vite + Tailwind CSS on the frontend, Node.js + Express on the backend, and SQLite for storage.

## Features

- Register / Login / Logout with JWT
- Create, edit, delete own blog posts
- View all posts and post details
- Comment on posts as a logged-in user
- Delete own comments

## Folder Structure

- `backend/` - Express API and SQLite database
- `frontend/` - React application with Tailwind

## Backend Setup

1. Open a terminal in `backend/`
2. Run `npm install`
3. Start the server with `npm start`

The backend listens on `http://localhost:4000`.

## Frontend Setup

1. Open a terminal in `frontend/`
2. Run `npm install`
3. Start the frontend with `npm run dev`

The frontend uses `http://localhost:4000/api` for API requests.

## Notes

- Authentication stores JWT and user data in `localStorage`
- The database file is created automatically as `backend/blog.db`
- If you want to customize the JWT secret, set `JWT_SECRET` before starting the backend
