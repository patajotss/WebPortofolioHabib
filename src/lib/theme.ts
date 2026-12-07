export const themeStorageKey = 'portfolio-theme';

const restoreTheme = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
`;

const previewAccent = `
  const accent = new URLSearchParams(location.search).get('accent');
  if (accent === 'blue' || accent === 'amber') {
    document.documentElement.dataset.accent = accent;
  }
`;

export const appearanceScript =
  process.env.NODE_ENV === 'development'
    ? restoreTheme + previewAccent
    : restoreTheme;
