import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  /** Home brings its own full-height hero, so it skips the header offset. */
  bare?: boolean;
}

/** Page body only. Header, footer and page transitions live in AnimatedRoutes so they never re-mount. */
export function Layout({ children, bare = false }: LayoutProps) {
  return <div className={bare ? "page-body" : "page-body page-body-inner"}>{children}</div>;
}
