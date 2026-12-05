import { createContext, useContext, useEffect } from 'react';

export interface RouteMeta {
  title: string;
  description: string;
}

export interface RouterContextValue {
  pathname: string;
  search: string;
  hash: string;
  navigate: (to: string) => void;
  setPageMeta: (meta: RouteMeta) => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}

export function usePageMeta(title: string, description: string) {
  const { setPageMeta } = useRouter();
  useEffect(() => {
    setPageMeta({ title, description });
  }, [title, description, setPageMeta]);
}
