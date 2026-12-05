import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { RouterContext, type RouteMeta } from './useRouter';

function normalizeLocation(input: string): { pathname: string; search: string; hash: string } {
  const url = new URL(input, window.location.origin);
  return {
    pathname: url.pathname === '/' ? '/' : url.pathname.replace(/\/+$/, ''),
    search: url.search,
    hash: url.hash,
  };
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState(() => ({
    pathname: window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, ''),
    search: window.location.search,
    hash: window.location.hash,
  }));

  useEffect(() => {
    const onPopState = () => {
      setLoc({
        pathname:
          window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, ''),
        search: window.location.search,
        hash: window.location.hash,
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const scrollToTarget = useCallback((hash: string) => {
    if (hash) {
      const targetId = hash.slice(1);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigate = useCallback(
    (to: string) => {
      const next = normalizeLocation(to);
      const currentFull = `${loc.pathname}${loc.search}${loc.hash}`;
      const nextFull = `${next.pathname}${next.search}${next.hash}`;
      if (currentFull !== nextFull) {
        window.history.pushState({}, '', nextFull);
        setLoc(next);
      }
      scrollToTarget(next.hash);
    },
    [loc.hash, loc.pathname, loc.search, scrollToTarget],
  );

  const setPageMeta = useCallback((meta: RouteMeta) => {
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', `https://visioners-school.co.ke${window.location.pathname}`);
    }
  }, []);

  const value = useMemo(
    () => ({
      ...loc,
      navigate,
      setPageMeta,
    }),
    [loc, navigate, setPageMeta],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}
