import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Loader2 } from 'lucide-react';
import { Router as WouterRouter, useLocation } from 'wouter';

import { AppProvider } from '@/context/AppContext';
import { useTranslation } from '@/hooks/useTranslation';
import { Layout } from '@/components/Layout';
import { PageMeta } from '@/components/PageMeta';
import { cleanPath, getPage } from '@/routes';

const queryClient = new QueryClient();

/** A page that cannot be downloaded (no connection, or a new release) offers a reload. */
class PageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <p className="mb-6">This page could not be loaded. Please check your connection.</p>
        <button className="text-primary underline" onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    );
  }
}

/** Shown while the next page's code is on its way. Fades in late, so quick loads do not flicker. */
function PageLoading() {
  const { t } = useTranslation();
  return (
    <div
      role="status"
      className="min-h-screen flex flex-col items-center pt-32 gap-3 text-muted-foreground animate-in fade-in duration-300 delay-150 fill-mode-both"
    >
      <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
      <span className="text-sm">{t("loading")}</span>
    </div>
  );
}

function Page({ path }: { path: string }) {
  // Chosen once per visit so that a page never remounts while it is in use.
  const [Current] = useState(() => getPage(path));
  return <Current />;
}

/** A newly opened page starts at the top. Back and forward keep the browser's own position. */
function useScrollToTop(path: string) {
  const lastPath = useRef(path);
  const wentBack = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      wentBack.current = true;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (lastPath.current !== path && !wentBack.current) window.scrollTo(0, 0);
    lastPath.current = path;
    wentBack.current = false;
  }, [path]);
}

function Pages() {
  const [location] = useLocation();
  const path = cleanPath(location);
  useScrollToTop(path);

  return (
    <Layout>
      <PageBoundary key={path}>
        <Suspense fallback={<PageLoading />}>
          <Page path={path} />
        </Suspense>
      </PageBoundary>
    </Layout>
  );
}

function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')} ssrPath={ssrPath}>
            <PageMeta />
            <Pages />
          </WouterRouter>
          <Toaster />
        </AppProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
