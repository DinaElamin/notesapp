import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import App from './App';
describe('deleteNote functionality', () => {
  test('deletes a note when delete button is clicked', () => {
    render(<App />);
    const titleInput = screen.getByLabelText(/title/i);
    const contentInput = screen.getByLabelText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    // Add a note
    fireEvent.change(titleInput, { target: { value: 'Delete Me' } });
    fireEvent.change(contentInput, { target: { value: 'To be deleted' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Delete Me')).toBeInTheDocument();
    expect(screen.getByText(/total notes: 1/i)).toBeInTheDocument();

    // Delete the note
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);
    expect(screen.queryByText('Delete Me')).not.toBeInTheDocument();
    expect(screen.getByText(/total notes: 0/i)).toBeInTheDocument();
  });
});

describe('editNote functionality', () => {
  test('edits a note and updates the content', () => {
    render(<App />);
    const titleInput = screen.getByLabelText(/title/i);
    const contentInput = screen.getByLabelText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    // Add a note
    fireEvent.change(titleInput, { target: { value: 'Original Title' } });
    fireEvent.change(contentInput, { target: { value: 'Original Content' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Original Title')).toBeInTheDocument();
    expect(screen.getByText('Original Content')).toBeInTheDocument();

    // Click edit
    const editButton = screen.getByRole('button', { name: /edit/i });
    fireEvent.click(editButton);

    // Update fields
    const updateButton = screen.getByRole('button', { name: /update note/i });
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });
    fireEvent.change(contentInput, { target: { value: 'Updated Content' } });
    fireEvent.click(updateButton);

    expect(screen.getByText('Updated Title')).toBeInTheDocument();
    expect(screen.getByText('Updated Content')).toBeInTheDocument();
    expect(screen.queryByText('Original Title')).not.toBeInTheDocument();
    expect(screen.queryByText('Original Content')).not.toBeInTheDocument();
    expect(screen.getByText(/total notes: 1/i)).toBeInTheDocument();
  });
});



describe('addNote functionality', () => {
  test('adds a valid note and displays it', () => {
    render(<App />);
    const titleInput = screen.getByLabelText(/title/i);
    const contentInput = screen.getByLabelText(/content/i);
    const addButton = screen.getByRole('button', { name: /add note/i });

    fireEvent.change(titleInput, { target: { value: 'Test Title' } });
    fireEvent.change(contentInput, { target: { value: 'Test Content' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
    expect(screen.getByText(/total notes: 1/i)).toBeInTheDocument();
  });

  test('shows error messages for empty fields and does not add note', () => {
    render(<App />);
    const addButton = screen.getByRole('button', { name: /add note/i });
    fireEvent.click(addButton);

    expect(screen.getByText(/title is required/i)).toBeInTheDocument();
    expect(screen.getByText(/content is required/i)).toBeInTheDocument();
    expect(screen.getByText(/total notes: 0/i)).toBeInTheDocument();
  });
});
