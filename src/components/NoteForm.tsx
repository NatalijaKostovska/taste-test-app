import { Plus } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import type { NoteColor } from '../types';
import { NOTE_COLORS, COLOR_LABELS } from '../types';

type NoteFormProps = {
  onAdd: (text: string, color: NoteColor) => void;
};

export function NoteForm({ onAdd }: NoteFormProps) {
  const [text, setText] = useState('');
  const [color, setColor] = useState<NoteColor>('yellow');
  const reduceMotion = useReducedMotion();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    onAdd(text, color);
    setText('');
  }

  return (
    <motion.form
      className="note-form"
      onSubmit={handleSubmit}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <label className="note-form__label" htmlFor="note-text">
        New note
      </label>
      <div className="note-form__input-wrap">
        <input
          id="note-text"
          className="note-form__input"
          type="text"
          placeholder="What is on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
        />
        <span className="note-form__hint">{text.length}/200</span>
      </div>

      <fieldset className="note-form__colors">
        <legend className="note-form__legend">Color</legend>
        <div className="note-form__swatches" role="radiogroup" aria-label="Note color">
          {NOTE_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={color === c}
              aria-label={COLOR_LABELS[c]}
              className={`note-form__swatch note-form__swatch--${c}${color === c ? ' note-form__swatch--selected' : ''}`}
              onClick={() => setColor(c)}
            />
          ))}
        </div>
      </fieldset>

      <button className="note-form__submit" type="submit" disabled={!text.trim()}>
        <Plus size={16} weight="bold" />
        Add note
      </button>
    </motion.form>
  );
}
