const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const app = express();
const PORT = process.env.PORT || 3000;
const dataDir = path.join(__dirname, 'data');
const jsonFile = path.join(dataDir, 'notes.json');
const textFile = path.join(dataDir, 'notes.txt');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

async function ensureDataFiles() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
    try {
      await fs.access(jsonFile);
    } catch (error) {
      await fs.writeFile(jsonFile, '[]', 'utf8');
    }
    try {
      await fs.access(textFile);
    } catch (error) {
      await fs.writeFile(textFile, '', 'utf8');
    }
  } catch (error) {
    console.error('Error ensuring data files:', error);
    throw error;
  }
}

app.get('/notes', async (req, res) => {
  try {
    await ensureDataFiles();
    const currentJson = await fs.readFile(jsonFile, 'utf8');
    const notes = JSON.parse(currentJson || '[]');
    return res.json(notes);
  } catch (error) {
    console.error('Error reading notes:', error);
    return res.status(500).json([]);
  }
});

app.post('/save-note', async (req, res) => {
  const noteText = typeof req.body.note === 'string' ? req.body.note.trim() : '';
  if (!noteText) {
    return res.status(400).json({ success: false, message: 'Note text is required.' });
  }

  const note = {
    text: noteText,
    savedAt: new Date().toISOString(),
  };

  try {
    await ensureDataFiles();

    const currentJson = await fs.readFile(jsonFile, 'utf8');
    const notes = JSON.parse(currentJson || '[]');
    notes.push(note);
    await fs.writeFile(jsonFile, JSON.stringify(notes, null, 2), 'utf8');

    const textEntry = `- ${note.savedAt}: ${note.text}\r\n`;
    await fs.appendFile(textFile, textEntry, 'utf8');

    return res.json({ success: true, message: 'Note saved successfully.' });
  } catch (error) {
    console.error('Error saving note:', error);
    return res.status(500).json({ success: false, message: 'Unable to save note.' });
  }
});

app.listen(PORT, () => {
  console.log(`Note taker server is running at http://localhost:${PORT}`);
});
