import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

// Layout only — colour/border/fill behaviour lives in the `.btn-*` classes
// (see global.css → Button fill-wipe). `min-h-11` meets the 44px touch target.
const base =
  'btn inline-flex items-center justify-center font-medium rounded-pill ' +
  'select-none min-h-11 active:scale-[0.99] disabled:opacity-50 ' +
  'disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
};

const sizes: Record<Size, string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-base px-7 py-3.5',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children?: ReactNode;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
type LinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };

export function Button(props: ButtonProps | LinkProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
  } = props;
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const label = <span className="btn__label">{children}</span>;

  if (rest.as === 'a') {
    const { as: _as, ...anchorProps } = rest as LinkProps;
    return (
      <a className={classes} {...anchorProps}>
        {label}
      </a>
    );
  }
  const { as: _as, ...buttonProps } = rest as ButtonProps;
  return (
    <button className={classes} {...buttonProps}>
      {label}
    </button>
  );
}
