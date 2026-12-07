'use client';

import { useSearchParams } from 'next/navigation';

import { trackEvent } from '@/lib/analytics';

import type {
  ProjectCardData,
  ProjectCardLabels,
  ProjectCategory,
} from '@/lib/projects';

import { ChoiceGroup } from './ChoiceGroup';
import { ProjectCard } from './ProjectCard';

type CategoryFilter = 'all' | ProjectCategory;

export function ProjectsExplorer({
  projects,
  options,
  labels,
  resultCounts,
}: {
  projects: ProjectCardData[];
  options: { value: CategoryFilter; label: string }[];
  labels: { filter: string; empty: string; cards: ProjectCardLabels };
  resultCounts: Record<CategoryFilter, string>;
}) {
  const value = useSearchParams().get('category');
  const category =
    options.find((option) => option.value === value)?.value ?? 'all';
  const visible =
    category === 'all'
      ? projects
      : projects.filter((project) => project.category === category);

  return (
    <>
      <div className="filter-bar">
        <ChoiceGroup
          label={labels.filter}
          options={options}
          selected={category}
          onSelect={(category) => {
            const url = new URL(window.location.href);
            if (category === 'all') url.searchParams.delete('category');
            else url.searchParams.set('category', category);
            window.history.replaceState(null, '', url);
            trackEvent({ name: 'filter_used', properties: { category } });
          }}
        />
        <p role="status" className="filter-count">
          {resultCounts[category]}
        </p>
      </div>
      {visible.length ? (
        <ProjectGrid projects={visible} labels={labels.cards} />
      ) : (
        <p className="placeholder empty-panel">{labels.empty}</p>
      )}
    </>
  );
}

export function ProjectGrid({
  projects,
  labels,
}: {
  projects: ProjectCardData[];
  labels: ProjectCardLabels;
}) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} labels={labels} />
      ))}
    </div>
  );
}
