import type { DashboardSource } from '@/lib/project-content';
import { httpsUrl } from '@/lib/urls';

function getEmbedUrl({ provider, embedUrl }: DashboardSource) {
  const url = httpsUrl(embedUrl);
  if (!url || url.port) return null;

  if (
    provider === 'looker' &&
    ['lookerstudio.google.com', 'datastudio.google.com'].includes(
      url.hostname,
    ) &&
    /^\/embed\/reporting\/[\w-]+(?:\/page\/[\w-]+)?\/?$/.test(url.pathname)
  ) {
    return url;
  }

  if (
    provider === 'tableau' &&
    url.hostname === 'public.tableau.com' &&
    /^\/views\/[^/]+\/[^/]+\/?$/.test(url.pathname)
  ) {
    url.searchParams.set(':embed', 'yes');
    return url;
  }

  if (
    provider === 'powerbi' &&
    url.hostname === 'app.powerbi.com' &&
    url.pathname === '/view' &&
    url.searchParams.get('r')
  ) {
    return url;
  }

  return null;
}

export function DashboardEmbed({
  sources,
  labels,
}: {
  sources: DashboardSource[];
  labels: {
    title: string;
    frameTitle: string;
    placeholder: string;
    fallback: string;
    open: string;
  };
}) {
  const approved = sources
    .map((source) => ({
      embed: getEmbedUrl(source),
      publicUrl: httpsUrl(source.publicUrl),
    }))
    .find(({ embed }) => embed);
  const direct =
    approved?.publicUrl ??
    approved?.embed ??
    sources.map(({ publicUrl }) => httpsUrl(publicUrl)).find((url) => url);

  return (
    <section className="dashboard-panel" aria-labelledby="dashboard-heading">
      <h3 id="dashboard-heading">{labels.title}</h3>
      {approved?.embed && (
        <iframe
          className="dashboard-frame"
          src={approved.embed.href}
          title={labels.frameTitle}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
          allowFullScreen
        />
      )}
      <div className="dashboard-fallback">
        <p className="placeholder">
          {approved ? labels.fallback : labels.placeholder}
        </p>
        {direct && (
          <a className="action action-secondary" href={direct.href}>
            {labels.open}
          </a>
        )}
      </div>
    </section>
  );
}
