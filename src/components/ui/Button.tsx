/**
 * @component Button
 * @description Botón reutilizable con variantes y estado de carga.
 */

import React, { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const VARIANT_STYLES: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: '#238636',
    color: 'white',
    border: 'none',
  },
  secondary: {
    background: '#21262d',
    color: '#c9d1d9',
    border: '1px solid #30363d',
  },
  danger: {
    background: '#b91c1c',
    color: 'white',
    border: 'none',
  },
  ghost: {
    background: 'transparent',
    color: '#58a6ff',
    border: 'none',
    textDecoration: 'underline',
  },
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  isLoading = false,
  fullWidth = false,
  children,
  disabled,
  style,
  ...rest
}) => {
  return (
    <button
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      style={{
        ...VARIANT_STYLES[variant],
        width: fullWidth ? '100%' : undefined,
        padding: '10px 16px',
        borderRadius: 8,
        fontSize: 14,
        fontWeight: 600,
        cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
        opacity: disabled || isLoading ? 0.7 : 1,
        transition: 'opacity 0.2s',
        fontFamily: 'inherit',
        ...style,
      }}
      {...rest}
    >
      {isLoading ? '⏳ Cargando...' : children}
    </button>
  );
};
