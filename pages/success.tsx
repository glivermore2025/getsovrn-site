// /pages/success.tsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import axios from 'axios';
import { getSupabaseClient } from '../lib/supabaseClient';

type SessionPayload =
  | {
      sessionType: 'dataset';
      dataset: {
        id: string;
        slug?: string | null;
        name: string;
        description?: string | null;
        unit_price_cents?: number | null;
      };
    }
  | {
      sessionType: 'listing';
      listing: {
        id: string;
        title: string;
        description?: string | null;
        file_path?: string | null;
        price?: number | null;
      };
    };

export default function SuccessPage() {
  const router = useRouter();
  const { session_id } = router.query;

  const [loading, setLoading] = useState(true);
  const [payload, setPayload] = useState<SessionPayload | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const supabase = getSupabaseClient();

  useEffect(() => {
    if (!session_id) return;
    (async () => {
      setLoading(true);
      setErrMsg(null);
      try {
        // Expect your /api/session/[id] to return { sessionType: 'dataset'|'listing', dataset|listing: {...} }
        const { data } = await axios.get(`/api/session/${session_id}`);
        setPayload(data as SessionPayload);
      } catch (e) {
        console.error('Failed to fetch session details:', e);
        setErrMsg('Could not fetch purchase details.');
      } finally {
        setLoading(false);
      }
    })();
  }, [session_id]);

  const handleDownloadListing = async (filePath?: string | null) => {
    if (!filePath) {
      alert('No downloadable file found for this listing.');
      return;
    }
    setDownloading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        alert('You must be logged in to download this file.');
        return;
      }

      const { data, error } = await supabase
        .storage
        .from('datasets')
        .createSignedUrl(filePath, 60);

      if (error || !data?.signedUrl) {
        console.error('Signed URL error:', error);
        alert('Failed to generate download link.');
        return;
      }

      window.open(data.signedUrl, '_blank');
    } finally {
      setDownloading(false);
    }
  };

  const handleGoToPurchasedData = () => {
    router.push('/buyer/purchased-data');
  };

  return (
    <div className="sovrn-shell px-4 py-10 sm:px-8">
      <Head>
        <title>Purchase Successful - Sovrn</title>
        <meta name="description" content="Your Sovrn data purchase has been confirmed." />
      </Head>

      <div className="mx-auto max-w-3xl">
      <header className="border-b border-[#23324a] pb-7">
        <p className="sovrn-kicker">Purchase confirmed</p>
        <div className="sovrn-gold-rule mt-3" />
        <h1 className="mt-5 text-3xl font-bold sm:text-4xl">Your data is ready.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Your receipt and access details are now available in Purchased Data.</p>
      </header>

      <div className="mt-6">
      {loading ? (
        <div className="sovrn-panel flex items-center gap-3 p-6 text-sm text-slate-400" role="status">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-600 border-t-white" />
          Confirming your purchase details…
        </div>
      ) : errMsg ? (
        <div className="rounded-lg border border-red-400/30 bg-red-500/10 p-5 text-sm leading-6 text-red-200" role="alert">{errMsg}</div>
      ) : !payload ? (
        <div className="rounded-lg border border-red-400/30 bg-red-500/10 p-5 text-sm leading-6 text-red-200" role="alert">No details are available for this purchase session.</div>
      ) : payload.sessionType === 'dataset' ? (
        <section className="sovrn-panel-raised max-w-2xl p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e2bd6a]">Data product</p>
          <h2 className="mt-2 text-xl font-semibold">
            {payload.dataset.name}
          </h2>
          {payload.dataset.description && (
            <p className="mt-3 text-sm leading-6 text-slate-400">{payload.dataset.description}</p>
          )}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleGoToPurchasedData}
              className="sovrn-button-primary"
            >
              View Purchased Data
            </button>
            <button
              onClick={() => router.push('/buyer/marketplace?mode=builder')}
              className="sovrn-button-secondary"
            >
              Continue Purchasing
            </button>
          </div>
        </section>
      ) : (
        <section className="sovrn-panel-raised max-w-2xl p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e2bd6a]">Data product</p>
          <h2 className="mt-2 text-xl font-semibold">
            {payload.listing.title}
          </h2>
          {payload.listing.description && (
            <p className="mt-3 text-sm leading-6 text-slate-400">{payload.listing.description}</p>
          )}
          <button
            onClick={() => handleDownloadListing(payload.listing.file_path)}
            disabled={downloading}
            className="sovrn-button-gold mt-6 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {downloading ? 'Preparing...' : 'Download Your Data'}
          </button>
        </section>
      )}
      </div>
      </div>
    </div>
  );
}
