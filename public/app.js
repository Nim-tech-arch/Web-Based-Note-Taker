const form = document.getElementById('note-form');
const noteInput = document.getElementById('note-input');
const statusMessage = document.getElementById('status-message');
const notesList = document.getElementById('notes-list');
const refreshButton = document.getElementById('refresh-notes');

async function fetchNotes() {
  try {
    const response = await fetch('/notes');
    const notes = await response.json();

    notesList.innerHTML = '';
    if (!Array.isArray(notes) || notes.length === 0) {
      notesList.innerHTML = '<li class="empty-state">No notes saved yet.</li>';
      return;
    }

    notes.forEach((note) => {
      const item = document.createElement('li');
      item.className = 'note-item';
      item.innerHTML = `
        <div class="note-text">${note.text}</div>
        <div class="note-meta">Saved at ${new Date(note.savedAt).toLocaleString()}</div>
      `;
      notesList.appendChild(item);
    });
  } catch (error) {
    notesList.innerHTML = '<li class="empty-state error">Unable to load saved notes.</li>';
    console.error(error);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  statusMessage.textContent = '';
  statusMessage.className = 'status';

  const noteText = noteInput.value.trim();
  if (!noteText) {
    statusMessage.textContent = 'Please enter a note before saving.';
    statusMessage.classList.add('error');
    return;
  }

  try {
    const response = await fetch('/save-note', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note: noteText }),
    });
    const result = await response.json();

    if (response.ok && result.success) {
      noteInput.value = '';
      statusMessage.textContent = 'Note saved successfully.';
      statusMessage.classList.add('success');
      await fetchNotes();
    } else {
      statusMessage.textContent = result.message || 'Failed to save note.';
      statusMessage.classList.add('error');
    }
  } catch (error) {
    statusMessage.textContent = 'Unable to reach the server. Please try again.';
    statusMessage.classList.add('error');
    console.error(error);
  }
});

refreshButton.addEventListener('click', fetchNotes);
window.addEventListener('DOMContentLoaded', fetchNotes);
