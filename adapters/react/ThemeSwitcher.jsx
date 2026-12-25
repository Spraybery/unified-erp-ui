import React, { useState, useEffect, useRef } from 'react';
import { ERP_THEMES, applyErpTheme, getSavedErpTheme } from '../../js/erp-theme';

/**
 * Drop-in React 12-theme dropdown switcher for the .erp-topbar.
 * Works with zero extra dependencies (lucide-react optional).
 */
export default function ThemeSwitcher({ defaultTheme = 'cerulean' }) {
  const [themeKey, setThemeKey] = useState(() => getSavedErpTheme(defaultTheme));
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    applyErpTheme(themeKey, false);
  }, [themeKey]);

  useEffect(() => {
    const onOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const active = ERP_THEMES[themeKey] || ERP_THEMES.cerulean;

  const selectTheme = (key) => {
    applyErpTheme(key, true);
    setThemeKey(key);
    setOpen(false);
  };

  return (
    <div ref={menuRef} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="erp-btn"
        style={{ minHeight: 30, padding: '0 9px', fontSize: 12, gap: 6 }}
        title="Switch dashboard theme"
      >
        <span
          style={{
            width: 9,
            height: 9,
            borderRadius: '50%',
            background: active.accent,
            border: '1px solid rgba(0,0,0,0.14)',
            flexShrink: 0,
          }}
        />
        <span>Theme</span>
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            right: 0,
            width: 215,
            background: '#FFFFFF',
            border: '1px solid var(--erp-border)',
            borderRadius: 4,
            boxShadow: '0 10px 25px rgba(15,23,42,0.12)',
            padding: '4px 0',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              padding: '5px 12px',
              fontSize: 10,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--erp-muted)',
              borderBottom: '1px solid var(--erp-row-border)',
            }}
          >
            Dashboard Theme
          </div>
          {Object.entries(ERP_THEMES).map(([key, t]) => {
            const isActive = key === themeKey;
            return (
              <button
                key={key}
                type="button"
                onClick={() => selectTheme(key)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '6px 12px',
                  background: isActive ? 'var(--erp-head-bg)' : 'transparent',
                  border: 0,
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: isActive ? 700 : 500,
                  color: 'var(--erp-heading)',
                  textAlign: 'left',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: t.rail, border: `2px solid ${t.accent}` }} />
                  {t.label}
                </span>
                {isActive && <span style={{ color: t.accent, fontWeight: 700 }}>✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
