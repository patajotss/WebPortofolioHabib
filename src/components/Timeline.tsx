export function Timeline({
  title,
  entries,
}: {
  title: string;
  entries: {
    id: string;
    period: string;
    title: string;
    organization: string;
    detail: string;
  }[];
}) {
  return (
    <section aria-labelledby="timeline-heading">
      <div className="section-heading">
        <h2 id="timeline-heading">{title}</h2>
      </div>
      <ol className="timeline">
        {entries.map((entry) => (
          <li key={entry.id}>
            <p className="timeline-period">{entry.period}</p>
            <div>
              <h3>{entry.title}</h3>
              <p>{entry.organization}</p>
              {entry.detail && <p className="placeholder">{entry.detail}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
