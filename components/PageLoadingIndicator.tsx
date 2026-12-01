import Router from 'next/router';
import { useEffect, useState } from 'react';

export default function PageLoadingIndicator() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const start = () => setLoading(true);
    const end = () => setLoading(false);
    Router.events.on('routeChangeStart', start);
    Router.events.on('routeChangeComplete', end);
    Router.events.on('routeChangeError', end);

    return () => {
      Router.events.off('routeChangeStart', start);
      Router.events.off('routeChangeComplete', end);
      Router.events.off('routeChangeError', end);
    };
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-1 bg-blue-400" role="status" aria-live="polite" aria-label="Loading page">
      <div className="h-full w-2/3 animate-pulse bg-blue-200" />
    </div>
  );
}
