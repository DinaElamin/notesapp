import React from 'react';

function NotesList({ notes, onDelete, onEdit }) {
  if (!notes.length) {
    return <p className="text-center">No notes yet.</p>;
  }
  return (
    <div className="row row-cols-1 row-cols-md-3 g-3 justify-content-center">
      {notes.map((note, idx) => (
        <div className="col" key={idx}>
          <div className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">{note.title}</h5>
              <p className="card-text flex-grow-1">{note.content}</p>
              <div className="d-flex gap-2 mt-2 align-self-end">
                <button className="btn btn-secondary" onClick={() => onEdit(idx)}>
                  Edit
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(idx)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default NotesList;
