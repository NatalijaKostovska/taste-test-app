import { useMemo, useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { Hero } from './components/Hero';
import { NoteForm } from './components/NoteForm';
import { NoteGrid } from './components/NoteGrid';
import { ThemeToggle } from './components/ThemeToggle';
import { useNotes } from './hooks/useNotes';
import { useTheme } from './hooks/useTheme';
import type { ColorFilter } from './types';

function App() {
  const { notes, addNote, deleteNote } = useNotes();
  const { theme, toggleTheme } = useTheme();
  const [filter, setFilter] = useState<ColorFilter>('all');

  const filteredNotes = useMemo(
    () =>
      filter === 'all'
        ? notes
        : notes.filter((note) => note.color === filter),
    [notes, filter],
  );

  return (
    <div className="app">
      <div className="app__top">
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
      <Hero />
      <main className="main">
        <NoteForm onAdd={addNote} />
        <FilterBar
          active={filter}
          onChange={setFilter}
          noteCount={filteredNotes.length}
        />
        <NoteGrid notes={filteredNotes} onDelete={deleteNote} />
      </main>
    </div>
  );
}

export default App;
