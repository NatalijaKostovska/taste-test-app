import { useCallback, useEffect, useState } from 'react';
import type { Note, NoteColor } from '../types';

const STORAGE_KEY = 'noteboard-notes';

function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Note[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveNotes(notes: Note[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() => loadNotes());

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const addNote = useCallback((text: string, color: NoteColor) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setNotes((prev) => [
      {
        id: crypto.randomUUID(),
        text: trimmed,
        color,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  return { notes, addNote, deleteNote };
}
