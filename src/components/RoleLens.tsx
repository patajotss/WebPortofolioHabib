'use client';

import { useState } from 'react';

import { trackEvent } from '@/lib/analytics';
import type { ProjectCardData } from '@/lib/projects';

import { ChoiceGroup } from './ChoiceGroup';
import { MediaBlock } from './MediaBlock';
import { SkillList, type RoleSummary } from './SkillList';

export function RoleLens({
  roles,
  featured,
  labels,
}: {
  roles: RoleSummary[];
  featured: ProjectCardData[];
  labels: {
    picker: string;
    skills: string;
    empty: string;
    thumbnail: string;
  };
}) {
  const [category, selectCategory] = useState(
    featured.find((project) => project.thumbnail && project.links.length)
      ?.category ?? 'data',
  );
  const selected = roles.find((role) => role.category === category);
  const matches = featured.filter((project) => project.category === category);
  const project =
    matches.find((item) => item.thumbnail && item.links.length) ?? matches[0];

  return (
    <div className="spotlight">
      <div className="spotlight-stage">
        <div className="spotlight-picker glass-surface">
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
        <MediaBlock
          asset={project?.thumbnail ?? null}
          category={category}
          placeholder={labels.thumbnail}
          sizes="(max-width: 720px) 92vw, 560px"
        />
      </div>
      <div className="spotlight-caption" aria-live="polite" aria-atomic="true">
        {project ? (
          <>
            <h2>{project.title}</h2>
            <p>{project.role}</p>
          </>
        ) : (
          <p>{labels.empty}</p>
        )}
        {!!selected?.skills.length && (
          <SkillList label={labels.skills} items={selected.skills} />
        )}
      </div>
    </div>
  );
}
