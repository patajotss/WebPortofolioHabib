export const themeStorageKey = 'portfolio-theme';

const restoreTheme = `
  try {
    if (localStorage.getItem(${JSON.stringify(themeStorageKey)}) === 'light') {
      document.documentElement.dataset.theme = 'light';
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
