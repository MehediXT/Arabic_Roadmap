# Classical Arabic Scholar Roadmap
## An Interactive Full-Stack Learning Platform

A comprehensive, modern web application for learning Classical Arabic from zero to advanced scholar level, featuring integrated video lectures, PDF support, progress tracking, study notes, focus timer, and daily tasks.

## 🎯 Features

✨ **Interactive Multimedia Curriculum**
- 4 comprehensive learning stages from beginner to advanced scholar
- 50+ classical Arabic textbooks and resources
- Video lectures alongside each learning material
- Real-time progress tracking

🎥 **Video Lecture Integration**
- Embedded YouTube video lectures
- Organized by topic and difficulty level
- Synchronized with PDF study materials
- Easy access to instructional content

📱 **Beautiful Modern UI**
- Purple & Indigo theme (modern & elegant design)
- Dual light/dark mode support
- Fully responsive design for all devices
- Smooth animations and transitions

📚 **Comprehensive Study Tools**
- Digital notebook with persistent storage
- Focus timer with audio bell notifications
- Daily checklist for tracking learning habits
- Placement quiz for personalized learning path
- Todo list for task management

📖 **Smart PDF Management**
- Integrated PDF viewer
- Support for all PDFs in `/pdfs` folder
- Download capability
- Fast file serving

## 📁 Project Structure

```
Arabic roadmap/
├── frontend/                  # React frontend (Vercel ready)
│   ├── src/
│   │   ├── App.js            # Main React component with curriculum
│   │   ├── index.js          # Entry point
│   │   ├── index.css         # Global styles
│   │   └── App.css           # Component styles
│   ├── public/               # Static files
│   ├── tailwind.config.js    # Tailwind CSS config
│   ├── postcss.config.js     # PostCSS config
│   └── package.json          # Frontend dependencies
├── backend/                   # Node.js/Express backend
│   ├── src/
│   │   ├── server.js         # Express server & API routes
│   │   └── database.js       # SQLite database initialization
│   ├── arabic_roadmap.db     # SQLite database file
│   └── package.json          # Backend dependencies
├── pdfs/                     # PDF files directory
├── README.md                 # Project documentation
├── package.json              # Root package file
├── setup.sh                  # Linux/Mac setup script
└── start.sh                  # Linux/Mac startup script
```

## 🚀 Quick Start

### Prerequisites
- Node.js v16+ and npm
- Git

### Installation

**1. Clone the repository:**
```bash
git clone https://github.com/MehediXT/Arabic_Roadmap.git
cd Arabic_Roadmap
```

**2. Setup Backend:**
```bash
cd backend
npm install
npm start
# Backend runs on http://localhost:5000
```

**3. Setup Frontend (new terminal):**
```bash
cd frontend
npm install
npm start
# Frontend runs on http://localhost:3000
```

## 🏗️ Architecture

### Frontend
- **Framework:** React 18.2
- **Styling:** Tailwind CSS with custom purple/indigo theme
- **PDF Viewing:** react-pdf
- **HTTP Client:** Axios
- **Build:** React Scripts

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** SQLite3
- **Middleware:** CORS, body-parser
- **File Upload:** Multer

## 📚 Learning Stages

1. **Stage 1: Foundational Texts**
   - Madinah Arabic Books 1-3
   - Basic grammar and vocabulary
   - Essential fluency practice

2. **Stage 2: Grammar Mastery**
   - Advanced verb patterns
   - Complex sentence structures
   - Classical text analysis

3. **Stage 3: Advanced Reading**
   - Classical Arabic literature
   - Historical texts
   - Religious scholarship

4. **Stage 4: Specialized Topics**
   - Quranic studies
   - Hadith studies
   - Islamic jurisprudence

## 🎨 Customization

### Change Colors
Edit color classes in [frontend/src/App.js](frontend/src/App.js):
- `purple-*` classes for primary accent (was amber)
- `indigo-*` classes for secondary accent (was emerald)

### Add PDFs
Place PDF files in `/pdfs` directory - they'll be automatically indexed.

### Add Video Lectures
Edit book objects in [frontend/src/App.js](frontend/src/App.js), add video URLs:
```javascript
videos: [
  { name: "🎥 Lecture Title", url: "https://youtu.be/..." }
]
```

## 📡 API Endpoints

**Backend runs on:** `http://localhost:5000`

- `GET /api` - API documentation
- `GET /api/pdfs` - List all PDFs
- `POST /api/pdfs/upload` - Upload new PDF
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
- `GET /api/progress` - Get progress stats

## 🚢 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set root directory to `frontend`
4. Add environment variable: `REACT_APP_API_URL=your-backend-url`
5. Deploy

### Backend (Render/Railway)
1. Set up PostgreSQL or MongoDB for database
2. Update database connection in `backend/src/server.js`
3. Deploy with your chosen platform
4. Set environment variables on deployment platform

## 📝 License

Open source project for learning and educational purposes.

## 👨‍💻 Author

**MehediXT** - Arabic learning platform enthusiast

## 📧 Support

For issues, questions, or suggestions, please create an issue on GitHub.

💾 **Data Management**
- SQLite database for persistent storage
- Automatic local storage backup
- Track book progress and completion
- Save study notes locally

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Modern web browser

## Installation & Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

### 3. Add PDF Files

Create a `pdfs` folder in the project root and add your classical Arabic PDF files:

```bash
mkdir -p pdfs
# Copy your PDF files to this folder
```

## Running the Application

### Option 1: Separate Terminals

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# App opens on http://localhost:3000
```

### Option 2: Using Concurrently (Recommended)

From the root directory:
```bash
npm install -g concurrently

concurrently "cd backend && npm start" "cd frontend && npm start"
```

## API Documentation

### PDF Endpoints
- `GET /api/pdfs/list` - Get list of available PDFs
- `GET /api/pdfs/view/:filename` - View PDF inline
- `GET /api/pdfs/download/:filename` - Download PDF file

### Progress Tracking
- `GET /api/progress/:bookId` - Get book progress
- `POST /api/progress/:bookId` - Update book progress

### Study Notes
- `GET /api/notes/:bookId` - Get book notes
- `POST /api/notes/:bookId` - Save book notes

### System
- `GET /api/health` - Health check

## Database

The application uses SQLite for persistent data storage:

**Tables:**
- `user_progress` - Track reading progress for each book
- `user_notes` - Store study notes for each book
- `daily_tasks` - Store daily task completion status
- `app_settings` - Application settings

Database file: `arabic_roadmap.db` (created automatically)

## Configuration

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Storage

- **Local Data**: Frontend stores progress and notes in browser's localStorage
- **Server Data**: Backend stores in SQLite database
- **PDF Files**: Served from `/pdfs` directory

## Keyboard Shortcuts

- `Tab` - Navigation between sections
- `Enter` - Select/Submit
- `Space` - Checkbox toggle

## Building for Production

### Frontend
```bash
cd frontend
npm run build
# Creates optimized build in build/ directory
```

### Backend
The backend is production-ready. Deploy with:
```bash
cd backend
npm install --production
npm start
```

## Troubleshooting

### PDFs not showing
- Ensure PDF files are in the `/pdfs` directory
- Check file names don't contain special characters
- Verify file extensions are `.pdf` (lowercase)

### Port already in use
Change ports in `.env` files:
```bash
# Backend
PORT=5001  # Change from 5000

# Frontend
REACT_APP_API_URL=http://localhost:5001
```

### Database issues
Delete `arabic_roadmap.db` to reset (will lose saved progress):
```bash
rm arabic_roadmap.db
```

## Contributing

This project is designed for personal Arabic learning. Feel free to:
- Add more PDF files to `/pdfs`
- Customize curriculum data in App.js
- Modify themes and colors
- Extend API endpoints

## Learning Path Overview

1. **Stage 1** (0-6 months): Foundation & Basic Reading
2. **Stage 2** (6-12 months): Grammar Building (Nahw & Sarf)
3. **Stage 3** (1-2 years): Intermediate Classical Arabic
4. **Stage 4** (2-4 years): Advanced Classical Level (Balaghah)
5. **Final Stage**: Scholar Texts (Lifelong Journey)

## Resources Included

- Madinah Arabic Book Series
- Al-Ajrumiyyah (Grammar)
- Riyad as-Salihin (Intermediate texts)
- Tafsir & Hadith references
- Classical rhetoric (Balaghah)

## License

Free for personal educational use.

## Support

For issues or questions, check the backend and frontend README files for specific documentation.

---

**"العِلْمُ صَيْدٌ وَالكِتَابَةُ قَيْدُهُ"**
*"Knowledge is a wild capture, and writing is its binding tether."*
