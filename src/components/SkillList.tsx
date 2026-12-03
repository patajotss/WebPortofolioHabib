import type { ProjectCategory } from '@/lib/projects';

export interface RoleSummary {
  category: ProjectCategory;
  label: string;
  shortLabel: string;
  skills: string[];
}

export function SkillList({ items }: { items: string[] }) {
  return (
    <ul className="skill-list">
      {items.map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  );
}

export function SkillGroups({ roles }: { roles: RoleSummary[] }) {
  return (
    <div className="skills-grid">
      {roles.map((role) => (
        <article className="skill-card" key={role.category}>
          <h3 lang="en">{role.label}</h3>
          <SkillList items={role.skills} />
        </article>
      ))}
    </div>
  );
}
