'use client';

import { useSyncExternalStore } from 'react';

import { themeStorageKey } from '@/lib/theme';

const themeChange = 'portfolio-themechange';

function subscribe(onChange: () => void) {
  window.addEventListener(themeChange, onChange);
  return () => window.removeEventListener(themeChange, onChange);
}

function isDark() {
  return document.documentElement.dataset.theme === 'dark';
}

function isDarkOnServer() {
  return false;
}

export function ThemeToggle({ label }: { label: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, isDarkOnServer);

  function toggleTheme() {
    const theme = isDark() ? 'light' : 'dark';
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
      aria-label={label}
      aria-pressed={dark}
      onClick={toggleTheme}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.5 15.2A9 9 0 0 1 8.8 3.5a9 9 0 1 0 11.7 11.7Z" />
      </svg>
    </button>
  );
}
