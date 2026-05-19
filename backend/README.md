# Classical Arabic Learning Roadmap - Backend
## Overview
This is the Node.js/Express backend server for the Classical Arabic Scholar Roadmap application.

## Features
- **PDF File Serving**: Serve and manage PDF files from the `/pdfs` folder
- **Database Management**: SQLite database for user progress, notes, and settings
- **REST API**: Complete API for frontend integration
- **CORS Support**: Cross-origin resource sharing enabled

## Installation
1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `npm install`

## Running
- Development: `npm run dev`
- Production: `npm start`

## API Endpoints

### PDF Management
- `GET /api/pdfs/list` - List all available PDFs
- `GET /api/pdfs/view/:filename` - View PDF inline
- `GET /api/pdfs/download/:filename` - Download PDF

### User Progress
- `GET /api/progress/:bookId` - Get book progress
- `POST /api/progress/:bookId` - Update book progress

### User Notes
- `GET /api/notes/:bookId` - Get book notes
- `POST /api/notes/:bookId` - Save book notes

### System
- `GET /api/health` - Health check endpoint

## Database
SQLite database is created at `/arabic_roadmap.db` with the following tables:
- `user_progress` - Tracks reading progress for each book
- `user_notes` - Stores study notes for each book
- `daily_tasks` - Tracks daily task completion
- `app_settings` - Application settings storage
