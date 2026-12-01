import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './Button.module.css';

/**
 * Figma `Button` (1003:148)
 * Type: Main / Alternative / Outlined / Ghost · Size: Medium(32) / Small(28) · State: Default / Disabled · Icon only
 */
export type ButtonVariant = 'main' | 'alternative' | 'outlined' | 'ghost';
export type ButtonSize = 'medium' | 'small';

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: IconName;
  iconRight?: IconName;
  /** 아이콘만 있는 버튼. 접근성을 위해 aria-label 필수 */
  iconOnly?: IconName;
  iconClassName?: string;
  children?: ReactNode;
};

export function Button({
  variant = 'main',
  size = 'medium',
  iconLeft,
  iconRight,
  iconOnly,
  iconClassName,
  className,
  children,
  type = 'button',
  disabled,
  ...rest
}: ButtonProps) {
  const tone = disabled ? 'disabled' : variant === 'main' ? 'inverse' : 'default';
  const cls = [
    styles.button,
    styles[variant],
    styles[size],
    iconOnly ? styles.iconOnly : '',
    size === 'medium' ? 'text-body-medium' : 'text-body-small',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={cls} disabled={disabled} {...rest}>
      {iconOnly ? (
        <Icon name={iconOnly} tone={tone} className={iconClassName} />
      ) : (
        <>
          {iconLeft && <Icon name={iconLeft} tone={tone} className={iconClassName} />}
          {children}
          {iconRight && <Icon name={iconRight} tone={tone} className={iconClassName} />}
        </>
      )}
    </button>
  );
}
