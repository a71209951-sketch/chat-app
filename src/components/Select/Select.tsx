import { useId, useRef, useState } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { Menu, type MenuOption } from '../Menu/Menu';
import { useClickOutside } from '../../hooks/useClickOutside';
import styles from './Select.module.css';

type SelectProps<T extends string> = {
  options: MenuOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** 스크린리더용 이름 (예: "도메인") */
  label: string;
  icon?: IconName;
  size?: 'medium' | 'small';
  /** select: Figma Field/Select(반경 14) · pill: Composer Scope(반경 full) · ghost: 배경 없는 텍스트형(정렬) */
  shape?: 'select' | 'pill' | 'ghost';
  /** 메뉴를 트리거 오른쪽 끝에 맞춤 */
  alignMenu?: 'left' | 'right';
  disabled?: boolean;
  className?: string;
};

/** Figma `Field/Select` (1003:356) — State Default / Open / Disabled */
export function Select<T extends string>({
  options,
  value,
  onChange,
  label,
  icon,
  size = 'medium',
  shape = 'select',
  alignMenu = 'left',
  disabled,
  className,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  useClickOutside(rootRef, () => setOpen(false), open);

  const current = options.find((o) => o.value === value) ?? options[0];
  const tone = disabled ? 'disabled' : 'default';

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={rootRef} className={[styles.root, className ?? ''].join(' ')}>
      <button
        ref={triggerRef}
        type="button"
        id={`${id}-trigger`}
        className={[
          styles.trigger,
          styles[size],
          styles[shape],
          open ? styles.open : '',
          shape === 'ghost' ? 'text-label-small' : size === 'medium' ? 'text-body-medium' : 'text-body-small',
        ].join(' ')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-menu` : undefined}
        aria-label={`${label}: ${current.label}`}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {icon && <Icon name={icon} tone={tone} />}
        <span>{current.label}</span>
        <Icon name="chevron-down" tone={tone} />
      </button>
      {open && (
        <Menu
          id={`${id}-menu`}
          labelledBy={`${id}-trigger`}
          className={[styles.menu, alignMenu === 'right' ? styles.menuRight : ''].join(' ')}
          options={options}
          value={value}
          size={size}
          onSelect={(v) => {
            onChange(v);
            close();
          }}
          onClose={close}
        />
      )}
    </div>
  );
}
