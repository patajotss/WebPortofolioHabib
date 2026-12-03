export function httpsUrl(value: string | null | undefined) {
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password
      ? url
      : null;
  } catch {
    return null;
  }
}

export function mailtoUrl(email: string | null) {
  return email && /^[^@\s?&#]+@[^@\s?&#]+\.[^@\s?&#]+$/.test(email)
    ? `mailto:${email}`
    : null;
}
