import type { ProjectCardData, ProjectCardLabels } from '@/lib/projects';

import { MediaBlock } from './MediaBlock';
import { PressableCard } from './MotionPrimitives';
import { SkillList } from './SkillList';
import { TrackedLink } from './TrackedLink';

export function ProjectCard({
  project,
  labels,
  highlighted = false,
}: {
  project: ProjectCardData;
  labels: ProjectCardLabels;
  highlighted?: boolean;
}) {
  return (
    <PressableCard
      className={
        highlighted ? 'project-card project-card-highlighted' : 'project-card'
      }
    >
      <MediaBlock
        asset={project.thumbnail}
        category={project.category}
        placeholder={labels.thumbnail}
      />
      <div className="project-card-body">
        <div className="project-card-meta">
          <span lang="en">{project.categoryLabel}</span>
          {highlighted && (
            <span className="project-highlight">{labels.highlighted}</span>
          )}
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <dl className="project-role">
          <dt>{labels.role}</dt>
          <dd>{project.role}</dd>
        </dl>
        {project.tags.length ? (
          <SkillList items={project.tags} />
        ) : (
          <p className="placeholder project-note">{labels.tags}</p>
        )}
        <div className="project-links">
          {project.links.length ? (
            <ul>
              {project.links.map(({ href, label }) => (
                <li key={label}>
                  <TrackedLink
                    href={href}
                    event={{
                      name: 'project_card_click',
                      properties: { project: project.title },
                    }}
                  >
                    {label}
                  </TrackedLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="placeholder project-note">{labels.links}</p>
          )}
        </div>
      </div>
    </PressableCard>
  );
}
