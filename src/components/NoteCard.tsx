import { Trash } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import type { Note } from '../types';

type NoteCardProps = {
  note: Note;
  index: number;
  onDelete: (id: string) => void;
};

const ROTATIONS = [-1.5, 0.8, -0.6, 1.2, -1, 0.5];

export function NoteCard({ note, index, onDelete }: NoteCardProps) {
  const reduceMotion = useReducedMotion();
  const rotation = ROTATIONS[index % ROTATIONS.length];

  return (
    <motion.article
      className={`note-card note-card--${note.color}`}
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.92, rotate: rotation - 4 }}
      animate={{ opacity: 1, scale: 1, rotate: rotation }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      whileHover={reduceMotion ? undefined : { y: -4, rotate: rotation + 0.5 }}
    >
      <p className="note-card__text">{note.text}</p>
      <button
        type="button"
        className="note-card__delete"
        onClick={() => onDelete(note.id)}
        aria-label="Delete note"
      >
        <Trash size={15} weight="bold" />
      </button>
    </motion.article>
  );
}
