import type { ReactNode } from 'react';

export function PageIntro({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="frame page-intro">
      <h1>{title}</h1>
      <div className="page-copy">{children}</div>
    </section>
  );
}
