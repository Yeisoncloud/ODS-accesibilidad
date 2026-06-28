/**
 * @component CreateUserForm
 * @description Formulario para crear un nuevo usuario con modo de accesibilidad.
 * Sprint 2 – Historia: Como admin quiero crear usuarios con tipo de accesibilidad.
 */

import React, { useState, FormEvent } from 'react';
import { CreateUserPayload, AccessibilityMode } from '../../types';
import { FormField } from '../../components/ui/FormField';
import { Button } from '../../components/ui/Button';
import { Notification } from '../../components/ui/Notification';
import { MODE_LABELS, MODE_DESCRIPTIONS } from '../../utils/userHelpers';

interface CreateUserFormProps {
  onSubmit: (payload: CreateUserPayload) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
  onClearMessages: () => void;
}

const EMPTY_FORM: CreateUserPayload = {
  username: '',
  password: '',
  name: '',
  mode: null,
};

const MODE_OPTIONS: { value: AccessibilityMode; icon: string }[] = [
  { value: 'blind', icon: '👁️' },
  { value: 'mute', icon: '🤟' },
  { value: 'deaf', icon: '👂' },
];

export const CreateUserForm: React.FC<CreateUserFormProps> = ({
  onSubmit,
  isLoading,
  error,
  successMessage,
  onClearMessages,
}) => {
  const [form, setForm] = useState<CreateUserPayload>(EMPTY_FORM);

  const setField = (key: keyof CreateUserPayload) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    onClearMessages();
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const selectMode = (mode: AccessibilityMode) => {
    onClearMessages();
    setForm((prev) => ({ ...prev, mode }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await onSubmit(form);
    if (ok) setForm(EMPTY_FORM);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario crear usuario"
      style={{ maxWidth: 500 }}
    >
      <h2 style={{ color: '#f0f6fc', margin: '0 0 1.2rem', fontSize: 16 }}>
        ➕ Crear nuevo usuario
      </h2>

      <FormField
        id="new-name"
        label="Nombre completo *"
        type="text"
        value={form.name}
        onChange={setField('name')}
        placeholder="Ej: Juan Pérez"
        required
      />
      <FormField
        id="new-username"
        label="Nombre de usuario *"
        type="text"
        value={form.username}
        onChange={setField('username')}
        placeholder="Ej: jperez"
        required
        autoComplete="off"
      />
      <FormField
        id="new-password"
        label="Contraseña *"
        type="password"
        value={form.password}
        onChange={setField('password')}
        placeholder="Mínimo 4 caracteres"
        required
        autoComplete="new-password"
      />

      {/* Selector de modo de accesibilidad */}
      <fieldset
        style={{ border: 'none', padding: 0, marginBottom: 16 }}
      >
        <legend
          style={{
            display: 'block',
            color: '#c9d1d9',
            fontSize: 12,
            marginBottom: 8,
          }}
        >
          Tipo de accesibilidad
        </legend>
        <div style={{ display: 'flex', gap: 8 }}>
          {MODE_OPTIONS.map(({ value, icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => selectMode(value)}
              aria-pressed={form.mode === value}
              style={{
                flex: 1,
                padding: '10px 6px',
                borderRadius: 8,
                border:
                  form.mode === value
                    ? '2px solid #238636'
                    : '1px solid #30363d',
                background: form.mode === value ? '#1a3a1e' : '#0d1117',
                color: '#f0f6fc',
                fontSize: 12,
                textAlign: 'center',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 3 }}>{icon}</div>
              <div style={{ fontWeight: 600 }}>{MODE_LABELS[value].split(' ')[1]}</div>
              <div style={{ color: '#8b949e', fontSize: 10, marginTop: 2 }}>
                {MODE_DESCRIPTIONS[value]}
              </div>
            </button>
          ))}
        </div>
      </fieldset>

      {error && <Notification type="error" message={error} onDismiss={onClearMessages} />}
      {successMessage && (
        <Notification type="success" message={successMessage} onDismiss={onClearMessages} />
      )}

      <Button type="submit" fullWidth isLoading={isLoading}>
        Crear usuario
      </Button>
    </form>
  );
};
