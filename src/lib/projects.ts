export const projectCategories = ['data', 'uiux', 'web'] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface ProjectCardData {
  id: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  role: string;
  summary: string;
  tags: string[];
  links: { href: string; label: string }[];
  thumbnail: ImageAsset | null;
}

export interface ProjectCardLabels {
  role: string;
  thumbnail: string;
  tags: string;
  links: string;
  highlighted: string;
}
