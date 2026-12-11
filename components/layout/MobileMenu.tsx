"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { Menu } from "lucide-react";

const MobileDrawer = dynamic(() => import("./MobileDrawer"), { ssr: false });

/** Menu button (tiny, always loaded). The drawer itself is fetched on first interaction. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  // Close when the route changes (link clicked)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onPointerEnter={() => void import("./MobileDrawer")}
        onTouchStart={() => void import("./MobileDrawer")}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex size-12 items-center justify-center rounded-xl text-asphalt transition-colors hover:bg-paper-2 lg:hidden"
      >
        <Menu className="size-6" aria-hidden="true" />
        <span className="sr-only">Open menu</span>
      </button>
      {loaded && <MobileDrawer open={open} onClose={close} pathname={pathname} />}
    </>
  );
}
