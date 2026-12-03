'use client';

import { useId } from 'react';

export function ChoiceGroup<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: { value: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
}) {
  const name = useId();

  return (
    <fieldset className="choice-group">
      <legend className="sr-only">{label}</legend>
      {options.map(({ value, label }) => (
        <label key={value} className="choice-label">
          <input
            className="sr-only"
            type="radio"
            name={name}
            value={value}
            checked={selected === value}
            onChange={() => onSelect(value)}
          />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}
