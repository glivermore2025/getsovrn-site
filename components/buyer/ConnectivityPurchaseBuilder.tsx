import axios from 'axios';
import { useEffect, useMemo, useState } from 'react';
import { getSupabaseClient } from '../../lib/supabaseClient';

type Dataset = {
  id: string;
  name: string;
  description?: string | null;
  unit_price_cents: number;
};

type PreviewRow = {
  date: string;
  platform: string;
  carrier: string;
  primary_network: string;
  disconnect_count: number;
  uptime_pct: number | null;
  contributor_count: number;
};

type PreviewResponse = {
  rows: PreviewRow[];
  totalCount: number;
  minPreviewContributorCount: number;
};

const parseCsv = (value: string) =>
  value.split(',').map((item) => item.trim()).filter(Boolean);

const oneYearAgo = () => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - 365);
  return date.toISOString().slice(0, 10);
};

const optionalNumber = (value: string) => (value.trim() ? Number(value) : undefined);

export default function ConnectivityPurchaseBuilder() {
  const supabase = getSupabaseClient();
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [rows, setRows] = useState<PreviewRow[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [minPreviewContributorCount, setMinPreviewContributorCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [buying, setBuying] = useState(false);
  const [error, setError] = useState('');
  const [dateFrom, setDateFrom] = useState(oneYearAgo);
  const [dateTo, setDateTo] = useState('');
  const [platforms, setPlatforms] = useState('');
  const [carriers, setCarriers] = useState('');
  const [networkTypes, setNetworkTypes] = useState('');
  const [uptimeMin, setUptimeMin] = useState('');
  const [uptimeMax, setUptimeMax] = useState('');
  const [disconnectMin, setDisconnectMin] = useState('');
  const [disconnectMax, setDisconnectMax] = useState('');

  const filters = useMemo(() => ({
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
    platforms: parseCsv(platforms),
    carriers: parseCsv(carriers),
    networkTypes: parseCsv(networkTypes),
    uptimeMin: optionalNumber(uptimeMin),
    uptimeMax: optionalNumber(uptimeMax),
    disconnectMin: optionalNumber(disconnectMin),
    disconnectMax: optionalNumber(disconnectMax),
    limit: 100,
  }), [carriers, dateFrom, dateTo, disconnectMax, disconnectMin, networkTypes, platforms, uptimeMax, uptimeMin]);

  const estimatedPrice = dataset ? ((dataset.unit_price_cents / 100) * totalCount).toFixed(2) : null;

  const refreshPreview = async () => {
    setLoading(true);
    setError('');
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) throw new Error('Please sign in to preview buyer datasets.');

      const response = await axios.post<PreviewResponse>('/api/buyer/datasets/connectivity/preview', filters, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      setRows(response.data.rows);
      setTotalCount(response.data.totalCount);
      setMinPreviewContributorCount(response.data.minPreviewContributorCount);
    } catch (requestError: any) {
      setRows([]);
      setTotalCount(0);
      setError(requestError?.response?.data?.error || requestError.message || 'Unable to load a preview.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from('datasets')
        .select('id, name, description, unit_price_cents')
        .eq('slug', 'connectivity')
        .maybeSingle();
      if (data) setDataset(data as Dataset);
    };
    load();
    refreshPreview();
    // The first preview intentionally uses the broad, one-year default range.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearFilters = () => {
    setDateFrom(oneYearAgo());
    setDateTo('');
    setPlatforms('');
    setCarriers('');
    setNetworkTypes('');
    setUptimeMin('');
    setUptimeMax('');
    setDisconnectMin('');
    setDisconnectMax('');
  };

  const purchase = async () => {
    if (!dataset || totalCount <= 0) return;
    setBuying(true);
    setError('');
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Please sign in to purchase access.');
      const response = await axios.post('/api/checkout_sessions', {
        datasetId: dataset.id,
        userId: user.id,
        quantity: totalCount,
        filterJson: filters,
      });
      if (!response.data?.url) throw new Error('Checkout could not be started.');
      window.location.assign(response.data.url);
    } catch (purchaseError: any) {
      setError(purchaseError?.response?.data?.error || purchaseError.message || 'Unable to start checkout.');
      setBuying(false);
    }
  };

  const fields = [
    ['Platforms', 'ios, android', platforms, setPlatforms, 'text'],
    ['Carriers', 'Verizon, AT&T', carriers, setCarriers, 'text'],
    ['Network types', 'wifi, cellular', networkTypes, setNetworkTypes, 'text'],
    ['Uptime minimum', 'Any', uptimeMin, setUptimeMin, 'number'],
    ['Uptime maximum', 'Any', uptimeMax, setUptimeMax, 'number'],
    ['Disconnect minimum', 'Any', disconnectMin, setDisconnectMin, 'number'],
    ['Disconnect maximum', 'Any', disconnectMax, setDisconnectMax, 'number'],
  ] as const;

  return (
    <section className="rounded-lg border border-gray-800 bg-gray-900 p-5 sm:p-7">
      <div className="flex flex-col gap-4 border-b border-gray-800 pb-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">Self-serve builder</p>
          <h2 className="mt-2 text-2xl font-semibold">Build a connectivity data slice</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-400">Set the coverage and quality constraints you need, preview buyer-safe aggregate rows, then purchase the matching dataset.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-right">
          <div className="rounded-lg border border-gray-800 bg-gray-950 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.16em] text-gray-500">Eligible rows</p>
            <p className="mt-1 text-xl font-semibold">{loading ? '...' : totalCount}</p>
          </div>
          <div className="rounded-lg border border-gray-800 bg-gray-950 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.16em] text-gray-500">Estimate</p>
            <p className="mt-1 text-xl font-semibold">{estimatedPrice ? `$${estimatedPrice}` : '$0.00'}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <form onSubmit={(event) => { event.preventDefault(); refreshPreview(); }} className="rounded-lg border border-gray-800 bg-gray-950 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Refine results</h3>
            <button type="button" onClick={clearFilters} className="text-sm font-medium text-blue-300 hover:text-blue-200">Clear filters</button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-gray-300">Date from<input type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-white" /></label>
            <label className="text-sm text-gray-300">Date to<input type="date" value={dateTo} onChange={(event) => setDateTo(event.target.value)} className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-white" /></label>
            {fields.map(([label, placeholder, value, setValue, type]) => (
              <label key={label} className="text-sm text-gray-300">
                {label}
                <input type={type} min={type === 'number' ? 0 : undefined} max={label.startsWith('Uptime') ? 100 : undefined} value={value} onChange={(event) => setValue(event.target.value)} placeholder={placeholder} className="mt-2 w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-white placeholder:text-gray-600" />
              </label>
            ))}
          </div>
          <button type="submit" disabled={loading} className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
            {loading ? 'Refreshing preview...' : 'Refresh preview'}
          </button>
        </form>

        <div className="min-w-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold">Buyer-safe preview</h3>
              <p className="mt-1 text-sm text-gray-400">Cohorts require at least {minPreviewContributorCount} contributor{minPreviewContributorCount === 1 ? '' : 's'}.</p>
            </div>
            <button type="button" onClick={purchase} disabled={buying || loading || totalCount <= 0 || !dataset} className="rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60">
              {buying ? 'Opening checkout...' : 'Purchase this slice'}
            </button>
          </div>
          {error ? <p role="alert" className="mt-4 rounded-lg border border-red-700 bg-red-950 p-3 text-sm text-red-200">{error}</p> : null}
          <div className="mt-5 overflow-x-auto rounded-lg border border-gray-800">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-950 text-gray-400"><tr><th className="px-3 py-3">Date</th><th className="px-3 py-3">Platform</th><th className="px-3 py-3">Carrier</th><th className="px-3 py-3">Network</th><th className="px-3 py-3">Uptime</th><th className="px-3 py-3">Contributors</th></tr></thead>
              <tbody>
                {rows.length ? rows.map((row) => <tr key={`${row.date}-${row.platform}-${row.carrier}-${row.primary_network}`} className="border-t border-gray-800"><td className="px-3 py-3">{row.date}</td><td className="px-3 py-3">{row.platform || 'Unknown'}</td><td className="px-3 py-3">{row.carrier || 'Unknown'}</td><td className="px-3 py-3">{row.primary_network || 'Unknown'}</td><td className="px-3 py-3">{row.uptime_pct == null ? 'N/A' : `${row.uptime_pct.toFixed(1)}%`}</td><td className="px-3 py-3">{row.contributor_count}</td></tr>) : <tr><td colSpan={6} className="px-3 py-12 text-center text-gray-500">{loading ? 'Loading preview...' : 'No buyer-safe rows match these filters.'}</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
