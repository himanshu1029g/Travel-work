import type { SVGProps } from "react";

/** Brand glyphs that Lucide does not ship. Decorative by default (aria-hidden). */

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      {/* speech bubble with tail */}
      <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.85L2.3 21.7l4.78-1.25A9.8 9.8 0 1 0 12 2.2Zm0 1.8a8 8 0 1 1-4.2 14.8l-.3-.18-2.8.74.75-2.73-.2-.32A8 8 0 0 1 12 4Z" />
      {/* handset */}
      <path d="M9.1 7.3c-.2-.45-.4-.46-.6-.47h-.5a1 1 0 0 0-.72.34 3 3 0 0 0-.94 2.24c0 1.32.96 2.6 1.1 2.78.13.18 1.86 2.98 4.6 4.06 2.28.9 2.74.72 3.24.67.5-.04 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.12-.25-.18-.52-.32-.27-.13-1.6-.79-1.84-.88-.25-.09-.43-.13-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34a8.1 8.1 0 0 1-1.5-1.87c-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.48.14-.16.18-.27.27-.45.1-.18.05-.34-.02-.48-.07-.13-.59-1.47-.84-1.98Z" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.3 4.3c-2.3 0-3.8 1.4-3.8 3.95v2.25H7.9v3h2.6V21h3Z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** The milestone mark (logo icon). Colours via props so it works on light and dark. */
export function MilestoneMark({
  body = "var(--color-asphalt)",
  cap = "var(--color-sarson)",
  lines = "var(--color-paper)",
  ...props
}: SVGProps<SVGSVGElement> & { body?: string; cap?: string; lines?: string }) {
  return (
    <svg viewBox="0 0 48 56" aria-hidden="true" focusable="false" {...props}>
      <path d="M4 54V24a20 20 0 0 1 40 0v30z" fill={body} />
      <path d="M8 32V24a16 16 0 0 1 32 0v8z" fill={cap} />
      <path d="M15.5 31.5C15.5 22 32.5 25 32.5 13.5" fill="none" stroke={body} strokeWidth="5.2" strokeLinecap="round" />
      <path d="M15.5 31.5C15.5 22 32.5 25 32.5 13.5" fill="none" stroke={cap} strokeWidth="1.1" strokeDasharray="2.2 2.2" />
      <rect x="12" y="38" width="24" height="3" rx="1.5" fill={lines} />
      <rect x="16" y="45" width="16" height="3" rx="1.5" fill={lines} />
    </svg>
  );
}
