'use client';

import { useState } from 'react';

import { Link } from '@/i18n/navigation';
import { trackEvent } from '@/lib/analytics';
import type {
  ProjectCardData,
  ProjectCardLabels,
  ProjectCategory,
} from '@/lib/projects';

import { ChoiceGroup } from './ChoiceGroup';
import { ProjectCard } from './ProjectCard';
import { SkillList, type RoleSummary } from './SkillList';

export function RoleLens({
  roles,
  featured,
  cards,
  labels,
}: {
  roles: RoleSummary[];
  featured: ProjectCardData[];
  cards: ProjectCardLabels;
  labels: {
    title: string;
    picker: string;
    skills: string;
    featured: string;
    empty: string;
    allProjects: string;
    roleStatus: Record<ProjectCategory, string>;
  };
}) {
  const [category, selectCategory] = useState<ProjectCategory>('data');
  const selected = roles.find((role) => role.category === category);
  const ordered = [
    ...featured.filter((project) => project.category === category),
    ...featured.filter((project) => project.category !== category),
  ];

  return (
    <div className="frame section-stack">
      <section className="role-lens" aria-labelledby="lens-title">
        <div className="lens-controls">
          <h2 id="lens-title">{labels.title}</h2>
          <ChoiceGroup
            label={labels.picker}
            options={roles.map((role) => ({
              value: role.category,
              label: role.shortLabel,
            }))}
            selected={category}
            onSelect={(role) => {
              selectCategory(role);
              trackEvent({ name: 'role_lens_select', properties: { role } });
            }}
          />
        </div>
        <div className="lens-summary">
          <h3>{labels.skills}</h3>
          <p className="sr-only" role="status">
            {labels.roleStatus[category]}
          </p>
          <SkillList items={selected?.skills ?? []} />
        </div>
      </section>
      <section aria-labelledby="featured-title" className="featured-section">
        <div className="section-heading section-heading-split">
          <h2 id="featured-title">{labels.featured}</h2>
          <Link className="action action-secondary" href="/projects">
            {labels.allProjects}
          </Link>
        </div>
        {ordered.length ? (
          <div className="project-grid featured-grid">
            {ordered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                labels={cards}
                highlighted={project.category === category}
              />
            ))}
          </div>
        ) : (
          <p className="placeholder">{labels.empty}</p>
        )}
      </section>
    </div>
  );
}
