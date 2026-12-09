const iconPaths = {
  introduction: 'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',
  projects: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  about:
    'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2',
  experience: 'M3 7h18v14H3zM8 7V4h8v3M3 12l9 2 9-2M10 13v3h4v-3',
  skills:
    'M7 7h10v10H7zM10 10h4v4h-4zM9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4',
  contact: 'M3 5h18v14H3zM3 6l9 7 9-7',
  cv: 'M5 3h9l5 5v13H5zM14 3v5h5M9 12h6m-6 4h6',
  code: 'M9 6l-6 6 6 6m6-12 6 6-6 6',
  panel: 'M3 5h18v14H3zM9 5v14',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-1.8 4.2L21 21',
  arrow: 'M5 5l14 14M8 19h11V8',
} as const;

export function SiteIcon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}
