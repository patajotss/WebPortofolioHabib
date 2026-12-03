'use client';

import { useEffect, useSyncExternalStore } from 'react';

import { themeStorageKey } from '@/lib/theme';

const themeChange = 'portfolio-themechange';

function subscribe(onChange: () => void) {
  window.addEventListener(themeChange, onChange);
  return () => window.removeEventListener(themeChange, onChange);
}

function isLight() {
  try {
    const stored = localStorage.getItem(themeStorageKey);
    if (stored === 'light' || stored === 'dark') return stored === 'light';
  } catch {
    // Fall back to the current page when storage is unavailable.
  }
  return document.documentElement.dataset.theme === 'light';
}

function isLightOnServer() {
  return false;
}

export function ThemeToggle({ label }: { label: string }) {
  const light = useSyncExternalStore(subscribe, isLight, isLightOnServer);

  useEffect(() => {
    document.documentElement.dataset.theme = isLight() ? 'light' : 'dark';
  }, [light]);

  function toggleTheme() {
    const theme = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // The theme still works for this page when storage is disabled.
    }
    window.dispatchEvent(new Event(themeChange));
  }

  return (
    <button
      type="button"
      className="control theme-toggle"
      aria-pressed={light}
      onClick={toggleTheme}
    >
      {label}
    </button>
  );
}
