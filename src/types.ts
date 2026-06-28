export type NoteColor = 'yellow' | 'pink' | 'blue' | 'green';

export type Note = {
  id: string;
  text: string;
  color: NoteColor;
  createdAt: number;
};

export type ColorFilter = NoteColor | 'all';

export const NOTE_COLORS: NoteColor[] = ['yellow', 'pink', 'blue', 'green'];

export const COLOR_LABELS: Record<NoteColor, string> = {
  yellow: 'Yellow',
  pink: 'Pink',
  blue: 'Blue',
  green: 'Green',
};
