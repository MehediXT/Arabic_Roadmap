import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pdfFolderPath = path.join(__dirname, '..', '..', 'pdfs');

export function getPdfList() {
  try {
    if (!fs.existsSync(pdfFolderPath)) {
      return [];
    }

    const files = fs.readdirSync(pdfFolderPath).filter(file => {
      return file.toLowerCase().endsWith('.pdf');
    });

    return files.map(file => {
      const filePath = path.join(pdfFolderPath, file);
      const stats = fs.statSync(filePath);
      const sizeInBytes = stats.size;
      const sizeInMB = (sizeInBytes / (1024 * 1024)).toFixed(2);
      
      return {
        filename: file,
        size: `${sizeInMB} MB`,
        path: filePath
      };
    });
  } catch (error) {
    console.error('Error reading PDF folder:', error);
    return [];
  }
}

export function getPdfPath(filename) {
  const safePath = path.join(pdfFolderPath, path.basename(filename));
  
  // Security check: ensure the file is within the pdfs directory
  if (!safePath.startsWith(pdfFolderPath)) {
    throw new Error('Invalid file path');
  }

  if (!fs.existsSync(safePath)) {
    throw new Error('File not found');
  }

  return safePath;
}

export function pdfFolderExists() {
  return fs.existsSync(pdfFolderPath);
}

export function getPdfFolderPath() {
  return pdfFolderPath;
}
