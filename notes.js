// DOM elements
const addNoteBtn = document.getElementById('add-note');
const noteTitle = document.getElementById('note-title');
const noteContent = document.getElementById('note-content');
const notesList = document.getElementById('notes-list');
const searchInput = document.getElementById('search');
const toggleThemeBtn = document.getElementById('toggle-theme');

// Load notes from localStorage
let notes = JSON.parse(localStorage.getItem('notes')) || [];

// Render notes
function renderNotes(filteredNotes = notes) {
    notesList.innerHTML = '';
    if(filteredNotes.length === 0) {
        notesList.innerHTML = '<p>No notes found.</p>';
        return;
    }
    filteredNotes.forEach((note, index) => {
        const noteDiv = document.createElement('div');
        noteDiv.classList.add('note');
        noteDiv.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <div class="note-buttons">
                <button class="edit-btn" onclick="editNote(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
            </div>
        `;
        notesList.appendChild(noteDiv);
    });
}

// Add note
addNoteBtn.addEventListener('click', () => {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if(title && content) {
        notes.push({title, content});
        localStorage.setItem('notes', JSON.stringify(notes));
        noteTitle.value = '';
        noteContent.value = '';
        renderNotes();
    } else {
        alert('Please enter both title and content!');
    }
});

// Delete note
function deleteNote(index) {
    if(confirm('Are you sure you want to delete this note?')) {
        notes.splice(index, 1);
        localStorage.setItem('notes', JSON.stringify(notes));
        renderNotes();
    }
}

// Edit note
function editNote(index) {
    const note = notes[index];
    const newTitle = prompt('Edit title:', note.title);
    const newContent = prompt('Edit content:', note.content);
    if(newTitle !== null && newContent !== null) {
        notes[index] = {title: newTitle, content: newContent};
        localStorage.setItem('notes', JSON.stringify(notes));
        renderNotes();
    }
}

// Search notes
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = notes.filter(note =>
        note.title.toLowerCase().includes(query) || note.content.toLowerCase().includes(query)
    );
    renderNotes(filtered);
});

// Dark mode toggle
toggleThemeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggleThemeBtn.textContent = document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
});

// Initial render
renderNotes();