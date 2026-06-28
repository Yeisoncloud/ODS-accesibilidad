/**
 * @component AppShell
 * @description Layout principal con encabezado y área de contenido.
 */

import React, { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
  bgColor?: string;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  bgColor = '#0d1117',
}) => {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: bgColor,
        fontFamily: "'Segoe UI', 'Roboto', sans-serif",
      }}
    >
      {children}
    </div>
  );
};

interface PageHeaderProps {
  icon: string;
  title: string;
  subtitle?: string;
  bgColor?: string;
  actions?: ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  icon,
  title,
  subtitle,
  bgColor = '#161b22',
  actions,
}) => {
  return (
    <header
      style={{
        background: bgColor,
        borderBottom: '1px solid #30363d',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span role="img" aria-hidden="true" style={{ fontSize: 24 }}>
          {icon}
        </span>
        <div>
          <h1 style={{ color: '#f0f6fc', fontWeight: 700, fontSize: 16, margin: 0 }}>
            {title}
          </h1>
          {subtitle && (
            <p style={{ color: '#8b949e', fontSize: 12, margin: 0 }}>{subtitle}</p>
          )}
        </div>
      </div>
      {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
    </header>
  );
};
