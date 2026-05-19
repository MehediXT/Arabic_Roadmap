import express from 'express';
import { getPdfList, getPdfPath } from '../src/pdfService.js';
import * as db from '../src/database.js';

const router = express.Router();

// GET /api/pdfs/list - List all available PDFs
router.get('/pdfs/list', (req, res) => {
  try {
    const pdfs = getPdfList();
    res.json({ pdfs });
  } catch (error) {
    console.error('Error listing PDFs:', error);
    res.status(500).json({ error: 'Failed to list PDFs' });
  }
});

// GET /api/pdfs/view/:filename - View PDF (inline)
router.get('/pdfs/view/:filename', (req, res) => {
  try {
    const filePath = getPdfPath(req.params.filename);
    res.sendFile(filePath);
  } catch (error) {
    console.error('Error viewing PDF:', error);
    res.status(404).json({ error: 'PDF not found' });
  }
});

// GET /api/pdfs/download/:filename - Download PDF
router.get('/pdfs/download/:filename', (req, res) => {
  try {
    const filePath = getPdfPath(req.params.filename);
    res.download(filePath);
  } catch (error) {
    console.error('Error downloading PDF:', error);
    res.status(404).json({ error: 'PDF not found' });
  }
});

// GET /api/progress/:bookId - Get book progress
router.get('/progress/:bookId', async (req, res) => {
  try {
    const progress = await db.getAsync(
      'SELECT * FROM user_progress WHERE book_id = ?',
      [req.params.bookId]
    );
    res.json({ progress: progress || null });
  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

// POST /api/progress/:bookId - Update book progress
router.post('/progress/:bookId', async (req, res) => {
  try {
    const { status } = req.body;
    const bookId = req.params.bookId;

    await db.runAsync(
      `INSERT OR REPLACE INTO user_progress (book_id, status, date_started, date_completed, updated_at)
       VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)`,
      [
        bookId,
        status,
        status === 'in_progress' ? new Date().toISOString() : null,
        status === 'completed' ? new Date().toISOString() : null
      ]
    );

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating progress:', error);
    res.status(500).json({ error: 'Failed to update progress' });
  }
});

// GET /api/notes/:bookId - Get book notes
router.get('/notes/:bookId', async (req, res) => {
  try {
    const notes = await db.getAsync(
      'SELECT * FROM user_notes WHERE book_id = ?',
      [req.params.bookId]
    );
    res.json({ notes: notes || null });
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
});

// POST /api/notes/:bookId - Save book notes
router.post('/notes/:bookId', async (req, res) => {
  try {
    const { content } = req.body;
    const bookId = req.params.bookId;

    await db.runAsync(
      `INSERT OR REPLACE INTO user_notes (book_id, content, updated_at)
       VALUES (?, ?, CURRENT_TIMESTAMP)`,
      [bookId, content]
    );

    res.json({ success: true });
  } catch (error) {
    console.error('Error saving notes:', error);
    res.status(500).json({ error: 'Failed to save notes' });
  }
});

// GET /api/health - Health check
router.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend server is running' });
});

export default router;
