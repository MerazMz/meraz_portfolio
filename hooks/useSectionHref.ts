import { useRouter } from "next/router";
import { useCallback } from "react";

/** In-page anchors on the home page, `/#section` links everywhere else. */
export function useSectionHref() {
  const { pathname } = useRouter();
  const isHome = pathname === "/";
  const href = useCallback((ref: string) => (isHome ? `#${ref}` : `/#${ref}`), [isHome]);
  return { href, isHome };
}
