# Frontend Documentation

## Overview
React-based frontend for the Classical Arabic Scholar Roadmap using Tailwind CSS for styling.

## Installation
```bash
npm install
```

## Running
```bash
npm start
```

App will open at `http://localhost:3000`

## Available Scripts

- `npm start` - Run development server
- `npm build` - Build for production
- `npm test` - Run tests

## Architecture

### Components
- `App.js` - Main application component with all features:
  - Curriculum roadmap with expandable stages
  - Focus timer with audio
  - Daily task checklist
  - Digital study notes
  - PDF library viewer
  - Quiz for self-placement

### State Management
Uses React hooks (useState, useEffect, useRef, useMemo):
- Theme management
- Book progress tracking
- Timer functionality
- Quiz state
- Notes management
- PDF listing

### Storage
- **localStorage**: User preferences, progress, notes, tasks
- **API Calls**: Fetch PDF list and serve documents from backend

## Styling
- Tailwind CSS for utility-first styling
- Custom CSS in `index.css`
- Dual theme support:
  - Manuscript Cream (light)
  - Midnight Emerald (dark)

## API Integration
Communicates with backend at `REACT_APP_API_URL`:
- PDF Management
- Progress tracking
- Notes persistence

## Browser Requirements
- Modern ES6+ support
- LocalStorage API
- Web Audio API (for timer chimes)
- File System API (for PDFs)

## Customization

### Change Theme Colors
Edit `tailwind.config.js` to modify color palette.

### Update Curriculum
Edit `CURRICULUM` array in `App.js` to add/remove stages or books.

### Modify UI
Use Tailwind classes to customize components.

## Performance
- Memoized calculations with `useMemo`
- Efficient re-renders with proper dependency arrays
- Optimized state management
