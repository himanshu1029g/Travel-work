import type { ReactNode } from "react";
import { Container } from "./Container";
import { PageHeader } from "./PageHeader";

/** Shared shell for the placeholder legal pages. */
export function LegalPage({
  title,
  path,
  updated,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader crumbs={[{ name: title, path }]} title={title} intro={`Last updated: ${updated}`} />
      <Container className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <p role="note" className="mb-8 rounded-2xl border border-sarson/50 bg-sarson-soft px-5 py-4 font-semibold">
            Placeholder text. This page must be reviewed and replaced by the business owner (ideally with legal advice) before launch.
          </p>
          <div className="space-y-6 text-ink-muted [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-asphalt [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
            {children}
          </div>
        </div>
      </Container>
    </>
  );
}
