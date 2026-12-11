import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { buttonClass } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="grid min-h-[60vh] place-items-center py-16 text-center">
      <div>
        {/* A milestone that says you took a wrong turn */}
        <div className="milestone mx-auto w-44 border border-paper-2" aria-hidden="true">
          <div className="bg-sarson px-4 pb-2 pt-6">
            <p className="signage text-lg font-extrabold">Wrong turn</p>
          </div>
          <p className="signage py-5 text-6xl font-extrabold">404</p>
        </div>
        <h1 className="mt-8 text-4xl font-extrabold sm:text-5xl">This road doesn&rsquo;t go anywhere</h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-ink-muted">
          The page you were looking for has moved or never existed. Let&rsquo;s get you back on the highway.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonClass("dark", "lg")}>
            Back to Home
          </Link>
          <Link href="/book/" className={buttonClass("primary", "lg")}>
            Book a Ride
          </Link>
        </div>
      </div>
    </Container>
  );
}
