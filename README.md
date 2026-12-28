# MonoSocial — MERN Social Media Platform

Beginner-friendly React + Express + MongoDB + JWT social media project.

## Features
- Register / login with JWT
- Create text posts and optional image URL
- Feed of posts
- Like / unlike posts
- Add comments
- Edit profile (API included)
- Follow / unfollow users

## Run locally
### Backend
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
4. `npm run dev`

### Frontend (second terminal)
1. `cd frontend`
2. `npm install`
3. Copy `.env.example` to `.env`
4. `npm run dev`
5. Open http://localhost:5173

Backend runs on port 5000. Never upload `.env` files to GitHub.
Image attachments use an image URL in this starter; cloud file uploads are not included.
