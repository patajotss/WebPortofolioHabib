'use client';

import { useState } from 'react';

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
  const [category, setCategory] = useState<CategoryFilter>('all');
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
            setCategory(category);
            trackEvent({ name: 'filter_used', properties: { category } });
          }}
        />
        <p role="status" className="filter-count">
          {resultCounts[category]}
        </p>
      </div>
      {visible.length ? (
        <div className="project-grid">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              labels={labels.cards}
            />
          ))}
        </div>
      ) : (
        <p className="placeholder empty-panel">{labels.empty}</p>
      )}
    </>
  );
}
