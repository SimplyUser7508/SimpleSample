import { memo, type ButtonHTMLAttributes, type PropsWithChildren } from 'react';
import classNames from 'classnames';
import styles from './Button.module.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'textBtn' | 'iconBtn' | 'changingBtn';
  className?: string;
}

const Button = memo(({
  children,
  variant = 'iconBtn',
  className,
  ...props
}: PropsWithChildren<ButtonProps>) => (
  <button
    className={classNames(styles.btn, styles[variant], className)}
    {...props}
  >
    {children}
  </button>
));

export default Button;
