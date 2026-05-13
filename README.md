# Simple Web-Based Note Taker

A minimal Node.js + Express note-taking app with a browser UI. Notes entered in the form are sent to the server and saved locally to both `data/notes.json` and `data/notes.txt`.

## Setup

1. Open a terminal in the project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. Open your browser at `http://localhost:3000`.

## How it works

- `public/index.html` contains the textarea and Save button.
- `public/app.js` sends the note text to the backend using `fetch`.
- `server.js` receives the note and writes it to `data/notes.json` and appends it to `data/notes.txt`.

## Files

- `server.js` - Express server and note-saving endpoint.
- `public/index.html` - Frontend form.
- `public/style.css` - Basic styling.
- `public/app.js` - Browser logic for sending notes and loading saved notes.
- `public/style.css` - Includes the note list layout.
- `data/notes.json` - Saved notes array.
- `data/notes.txt` - Saved notes text log.

## Note list view

After loading the page, the app fetches existing saved notes from the server and displays them under "Saved Notes." You can refresh the list manually with the Refresh button, and the list updates automatically after saving a new note.
