import type { ColorFilter } from '../types';
import { NOTE_COLORS, COLOR_LABELS } from '../types';

type FilterBarProps = {
  active: ColorFilter;
  onChange: (filter: ColorFilter) => void;
  noteCount: number;
};

const FILTERS: { value: ColorFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  ...NOTE_COLORS.map((color) => ({
    value: color as ColorFilter,
    label: COLOR_LABELS[color],
  })),
];

export function FilterBar({ active, onChange, noteCount }: FilterBarProps) {
  return (
    <div className="filter-bar">
      <p className="filter-bar__count">
        {noteCount} {noteCount === 1 ? 'note' : 'notes'}
      </p>
      <div className="filter-bar__pills" role="group" aria-label="Filter notes by color">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`filter-bar__pill${active === value ? ' filter-bar__pill--active' : ''}`}
            onClick={() => onChange(value)}
          >
            {value !== 'all' && (
              <span className={`filter-bar__dot filter-bar__dot--${value}`} aria-hidden />
            )}
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
