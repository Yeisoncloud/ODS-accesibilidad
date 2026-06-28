/**
 * @component FormField
 * @description Campo de formulario accesible con label y mensaje de error.
 */

import React, { InputHTMLAttributes } from 'react';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  id: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  id,
  ...inputProps
}) => {
  return (
    <div style={{ marginBottom: 14 }}>
      <label
        htmlFor={id}
        style={{ display: 'block', color: '#c9d1d9', fontSize: 12, marginBottom: 5 }}
      >
        {label}
      </label>
      <input
        id={id}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={!!error}
        style={{
          width: '100%',
          padding: '9px 11px',
          background: '#0d1117',
          border: `1px solid ${error ? '#7f2020' : '#30363d'}`,
          borderRadius: 7,
          color: '#f0f6fc',
          fontSize: 13,
          outline: 'none',
          boxSizing: 'border-box',
          fontFamily: 'inherit',
        }}
        {...inputProps}
      />
      {error && (
        <span
          id={`${id}-error`}
          role="alert"
          style={{ fontSize: 11, color: '#ff7b7b', marginTop: 4, display: 'block' }}
        >
          {error}
        </span>
      )}
    </div>
  );
};
