import type { ProjectCardData, ProjectCardLabels } from '@/lib/projects';

import { MediaBlock } from './MediaBlock';
import { PressableCard } from './MotionPrimitives';
import { SkillList } from './SkillList';
import { TrackedLink } from './TrackedLink';

export function ProjectCard({
  project,
  labels,
}: {
  project: ProjectCardData;
  labels: ProjectCardLabels;
}) {
  return (
    <PressableCard className="project-card" id={`project-${project.id}`}>
      <MediaBlock
        asset={project.thumbnail}
        category={project.category}
        placeholder={labels.thumbnail}
      />
      <div className="project-card-body">
        <div className="project-card-meta">
          <span lang="en">{project.categoryLabel}</span>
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
              {project.links.map(({ href, label }, index) => (
                <li key={label}>
                  <TrackedLink
                    href={href}
                    className={
                      index === 0
                        ? 'action action-secondary project-primary-link'
                        : undefined
                    }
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
