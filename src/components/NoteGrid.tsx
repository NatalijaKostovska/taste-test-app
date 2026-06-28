import { NotePencil } from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Note } from '../types';
import { NoteCard } from './NoteCard';

type NoteGridProps = {
  notes: Note[];
  onDelete: (id: string) => void;
};

export function NoteGrid({ notes, onDelete }: NoteGridProps) {
  const reduceMotion = useReducedMotion();

  if (notes.length === 0) {
    return (
      <motion.div
        className="note-grid__empty"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <NotePencil size={32} weight="duotone" className="note-grid__empty-icon" />
        <p className="note-grid__empty-title">Your wall is empty</p>
        <p className="note-grid__empty-text">Write your first note above to get started.</p>
      </motion.div>
    );
  }

  return (
    <div className="note-grid">
      <AnimatePresence mode="popLayout">
        {notes.map((note, index) => (
          <NoteCard key={note.id} note={note} index={index} onDelete={onDelete} />
        ))}
      </AnimatePresence>
    </div>
  );
}
