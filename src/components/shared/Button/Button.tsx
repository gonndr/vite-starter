import { ComponentProps } from 'react';
import styles from './Button.module.scss';

type Props = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'icon';
};

const Button = ({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  ...props
}: Props) => (
  <button
    type={type}
    className={[styles.button, className].filter(Boolean).join(' ')}
    data-variant={variant}
    data-size={size}
    {...props}
  />
);

export default Button;
