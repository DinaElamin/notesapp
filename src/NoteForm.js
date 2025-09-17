import React, { useState } from 'react';

// You can use Bootstrap by including its CDN in public/index.html or installing it via npm

export default function NoteForm({ onAddNote, initialData, isEditing, onCancelEdit }) {
  const [title, setTitle] = useState(initialData ? initialData.title : '');
  const [content, setContent] = useState(initialData ? initialData.content : '');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!content.trim()) newErrors.content = 'Content is required';
    return newErrors;
  };

  React.useEffect(() => {
    if (isEditing && initialData) {
      setTitle(initialData.title);
      setContent(initialData.content);
    } else if (!isEditing) {
      setTitle('');
      setContent('');
    }
  }, [initialData, isEditing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    if (onAddNote) {
      onAddNote({ title, content });
    }
    setTitle('');
    setContent('');
    setErrors({});
  };

  return (
    <form className="container mt-5 p-4 bg-white rounded shadow-sm" onSubmit={handleSubmit} style={{maxWidth: 500}}>
      <div className="mb-3">
        <label htmlFor="title" className="form-label fw-bold">Title</label>
        <input
          id="title"
          type="text"
          className={`form-control${errors.title ? ' is-invalid' : ''}`}
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        {errors.title && <div className="invalid-feedback">{errors.title}</div>}
      </div>
      <div className="mb-3">
        <label htmlFor="content" className="form-label fw-bold">Content</label>
        <textarea
          id="content"
          className={`form-control${errors.content ? ' is-invalid' : ''}`}
          value={content}
          onChange={e => setContent(e.target.value)}
        />
        {errors.content && <div className="invalid-feedback">{errors.content}</div>}
      </div>
      <div className="d-flex gap-2">
        <button
          type="submit"
          className="btn btn-primary fw-bold"
        >
          {isEditing ? 'Update Note' : 'Add Note'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-secondary fw-bold" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
