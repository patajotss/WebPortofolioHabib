import { Glass } from 'glisse';

import type { Locale } from '@/i18n/routing';
import type { ImageAsset } from '@/lib/projects';

import { MediaBlock } from './MediaBlock';
import { QuickLinks } from './QuickLinks';
import { SiteIcon } from './SiteIcon';

export function ProfileShowcase({
  name,
  roles,
  education,
  portrait,
  photoLabel,
  projectsLabel,
  contactLabel,
  locale,
}: {
  name: string;
  roles: string[];
  education: string;
  portrait: ImageAsset | null;
  photoLabel: string;
  projectsLabel: string;
  contactLabel: string;
  locale: Locale;
}) {
  return (
    <div className="profile-showcase">
      <div
        className="profile-wallpaper"
        data-glisse-backdrop=""
        aria-hidden="true"
      />
      <Glass variant="regular" className="profile-card">
        <MediaBlock
          asset={portrait}
          category="portrait"
          placeholder={photoLabel}
          sizes="110px"
        />
        <div className="profile-card-copy">
          <p className="profile-caption">{name}</p>
          <p className="profile-roles" lang="en">
            {roles.join(' · ')}
          </p>
          <p className="profile-education">{education}</p>
        </div>
      </Glass>
      <div className="profile-actions">
        <div className="actions">
          <a className="action action-primary" href="#projects">
            <SiteIcon name="arrow" />
            {projectsLabel}
          </a>
          <a className="action profile-contact" href="#contact">
            {contactLabel}
          </a>
        </div>
        <Glass className="profile-links">
          <QuickLinks locale={locale} source="hero" />
        </Glass>
      </div>
    </div>
  );
}
