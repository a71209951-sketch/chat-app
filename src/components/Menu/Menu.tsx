import { useEffect, useRef } from 'react';
import styles from './Menu.module.css';

export type MenuOption<T extends string = string> = { value: T; label: string };

type MenuProps<T extends string> = {
  options: MenuOption<T>[];
  value: T;
  onSelect: (value: T) => void;
  onClose: () => void;
  size?: 'medium' | 'small';
  id?: string;
  labelledBy?: string;
  className?: string;
};

/** Figma `Menu/List` (1003:329) — Size Medium(item 32) / Small(item 28) */
export function Menu<T extends string>({
  options,
  value,
  onSelect,
  onClose,
  size = 'medium',
  id,
  labelledBy,
  className,
}: MenuProps<T>) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const selected = listRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    (selected ?? listRef.current?.querySelector<HTMLButtonElement>('button'))?.focus();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? []);
    const idx = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      onClose();
    }
  };

  return (
    <ul
      ref={listRef}
      id={id}
      role="listbox"
      aria-labelledby={labelledBy}
      className={[styles.menu, className ?? ''].join(' ')}
      onKeyDown={onKeyDown}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <li key={opt.value} role="presentation">
            <button
              type="button"
              role="option"
              aria-selected={selected}
              className={[styles.item, styles[size], selected ? styles.selected : '', 'text-body-medium'].join(' ')}
              onClick={() => onSelect(opt.value)}
            >
              <span className={styles.label}>{opt.label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
