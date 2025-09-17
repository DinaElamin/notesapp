
import './App.css';
import NoteForm from './NoteForm';
import NotesList from './NotesList';
import React, { useState } from 'react';

function App() {
  const [notes, setNotes] = useState([]);
  const [editIdx, setEditIdx] = useState(null);
  const [editNote, setEditNote] = useState(null);

  const handleAddNote = (note) => {
    if (editIdx !== null) {
      setNotes(prev => prev.map((n, i) => i === editIdx ? note : n));
      setEditIdx(null);
      setEditNote(null);
    } else {
      setNotes(prev => [note, ...prev]);
    }
  };

  const handleDeleteNote = (idx) => {
    setNotes(prev => prev.filter((_, i) => i !== idx));
    if (editIdx === idx) {
      setEditIdx(null);
      setEditNote(null);
    }
  };

  const handleEditNote = (idx) => {
    setEditIdx(idx);
    setEditNote(notes[idx]);
  };

  const handleCancelEdit = () => {
    setEditIdx(null);
    setEditNote(null);
  };

  return (
    <div className="App bg-light min-vh-100">
      <header className="bg-primary text-white py-4 mb-4 shadow">
        <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between">
          <h1 className="mb-0">Notes App</h1>
          <span className="fs-5">Total Notes: <span className="badge bg-light text-primary">{notes.length}</span></span>
        </div>
      </header>
      <NoteForm
        onAddNote={handleAddNote}
        initialData={editNote}
        isEditing={editIdx !== null}
        onCancelEdit={handleCancelEdit}
      />
      <div className="container mt-4">
        <NotesList notes={notes} onDelete={handleDeleteNote} onEdit={handleEditNote} />
      </div>
    </div>
  );
}

export default App;
