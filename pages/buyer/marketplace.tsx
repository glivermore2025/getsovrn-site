import Head from 'next/head';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import { DataProduct } from '../../lib/types';
import DataProductFilters from '../../components/buyer/DataProductFilters';
import DataProductCard from '../../components/buyer/DataProductCard';
import ConnectivityPurchaseBuilder from '../../components/buyer/ConnectivityPurchaseBuilder';
import EmptyState from '../../components/EmptyState';

type MarketplaceProduct = DataProduct & {
  href?: string;
  safeCohorts?: number;
};

type MarketplaceResponse = {
  products: MarketplaceProduct[];
  generatedAt: string;
};

export default function BuyerMarketplacePage() {
  const router = useRouter();
  const [products, setProducts] = useState<MarketplaceProduct[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [geography, setGeography] = useState('all');
  const [useCase, setUseCase] = useState('all');
  const [refreshFrequency, setRefreshFrequency] = useState('all');
  const [aggregationLevel, setAggregationLevel] = useState('all');
  const [privacyLevel, setPrivacyLevel] = useState('all');
  const [pricingModel, setPricingModel] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minQuality, setMinQuality] = useState('');
  const [sortKey, setSortKey] = useState('relevance');
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [generatedAt, setGeneratedAt] = useState<string | null>(null);
  const mode = router.query.mode === 'builder' ? 'builder' : 'packages';

  const setMode = (nextMode: 'packages' | 'builder') => {
    router.push({ pathname: '/buyer/marketplace', query: nextMode === 'builder' ? { mode: 'builder' } : {} }, undefined, { shallow: true });
  };

  const filtered = useMemo(() => {
    const minPriceNumber = minPrice.trim() === '' ? null : Number(minPrice);
    const maxPriceNumber = maxPrice.trim() === '' ? null : Number(maxPrice);
    const qualityNumber = minQuality.trim() === '' ? null : Number(minQuality);

    return products.filter((product) => {
      if (category !== 'all' && product.category !== category) return false;
      if (geography !== 'all' && product.geography !== geography) return false;
      if (useCase !== 'all' && product.buyerUseCase !== useCase) return false;
      if (refreshFrequency !== 'all' && product.refreshFrequency !== refreshFrequency) return false;
      if (aggregationLevel !== 'all' && product.aggregationLevel !== aggregationLevel) return false;
      if (privacyLevel !== 'all' && product.privacyLevel !== privacyLevel) return false;
      if (pricingModel !== 'all' && product.pricingModel !== pricingModel) return false;
      if (search) {
        const normalized = search.toLowerCase();
        if (
          !product.name.toLowerCase().includes(normalized) &&
          !product.description.toLowerCase().includes(normalized) &&
          !product.buyerUseCase.toLowerCase().includes(normalized) &&
          !product.geography.toLowerCase().includes(normalized)
        ) {
          return false;
        }
      }
      if (minPriceNumber != null && !Number.isNaN(minPriceNumber) && product.priceCents != null && product.priceCents < minPriceNumber * 100) return false;
      if (maxPriceNumber != null && !Number.isNaN(maxPriceNumber) && product.priceCents != null && product.priceCents > maxPriceNumber * 100) return false;
      if (qualityNumber != null && !Number.isNaN(qualityNumber) && product.qualityScore != null && product.qualityScore < qualityNumber) return false;
      return product.status === 'active' || product.status === 'coming_soon';
    });
  }, [products, category, geography, useCase, refreshFrequency, aggregationLevel, privacyLevel, search, minPrice, maxPrice, minQuality, pricingModel]);

  const sortedProducts = useMemo(() => {
    const items = [...filtered];
    switch (sortKey) {
      case 'price':
        return items.sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0));
      case 'coverage':
        return items.sort((a, b) => (b.recordCount ?? 0) - (a.recordCount ?? 0));
      case 'quality':
        return items.sort((a, b) => (b.qualityScore ?? 0) - (a.qualityScore ?? 0));
      case 'newest':
        return items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      default:
        return items.sort((a, b) => {
          if (a.status !== b.status) return a.status === 'active' ? -1 : 1;
          return (b.safeCohorts ?? 0) - (a.safeCohorts ?? 0);
        });
    }
  }, [filtered, sortKey]);

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))),
    [products]
  );
  const geographies = useMemo(
    () => Array.from(new Set(products.map((product) => product.geography))),
    [products]
  );
  const useCases = useMemo(
    () => Array.from(new Set(products.map((product) => product.buyerUseCase))),
    [products]
  );
  const refreshFrequencies = useMemo(
    () => Array.from(new Set(products.map((product) => product.refreshFrequency))),
    [products]
  );
  const aggregationLevels = useMemo(
    () => Array.from(new Set(products.map((product) => product.aggregationLevel))),
    [products]
  );
  const privacyLevels = useMemo(
    () => Array.from(new Set(products.map((product) => product.privacyLevel))),
    [products]
  );
  const pricingModels = useMemo(
    () => Array.from(new Set(products.map((product) => product.pricingModel))),
    [products]
  );

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoadingProducts(true);
    setLoadError('');
    try {
      const response = await fetch('/api/buyer/marketplace');
      const payload = (await response.json()) as MarketplaceResponse & { error?: string };

      if (!response.ok) {
        throw new Error(payload.error || 'Failed to load marketplace inventory');
      }

      setProducts(payload.products || []);
      setGeneratedAt(payload.generatedAt || null);
    } catch (error: any) {
      console.error('Failed to load marketplace products', error);
      setLoadError(error?.message || 'Failed to load marketplace inventory');
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  const activeProducts = products.filter((product) => product.status === 'active');
  const totalAvailableRows = products.reduce((sum, product) => sum + (product.recordCount ?? 0), 0);
  const totalSafeCohorts = products.reduce((sum, product) => sum + (product.safeCohorts ?? 0), 0);

  return (
    <div className="sovrn-shell p-4 sm:p-8">
      <Head>
        <title>Buyer Marketplace - Sovrn</title>
      </Head>

      <div className="mx-auto max-w-screen-2xl space-y-6">
        <section className="sovrn-panel-raised p-5 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="sovrn-kicker">Sovrn buyer marketplace</p>
              <div className="sovrn-gold-rule mt-3" />
              <h1 className="mt-5 text-3xl font-bold sm:text-4xl">Source data with provenance.</h1>
              <p className="mt-3 max-w-3xl text-lg text-slate-300">
                Discover pre-packaged data products or build a precise, buyer-safe connectivity slice from one marketplace.
              </p>
              {generatedAt ? (
                <p className="mt-3 text-xs text-slate-500">Inventory refreshed {new Date(generatedAt).toLocaleString()}</p>
              ) : null}
            </div>
            <div className="grid gap-2 sm:grid-cols-3 lg:min-w-[500px]">
              <div className="rounded-lg border border-[#3a66b0] bg-[#102340] px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-200">Products</p>
                <p className="mt-2 text-2xl font-semibold">{loadingProducts ? '...' : activeProducts.length}</p>
              </div>
              <div className="rounded-lg border border-[#4c4026] bg-[#17150f] px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e2bd6a]">Safe cohorts</p>
                <p className="mt-2 text-2xl font-semibold">{loadingProducts ? '...' : totalSafeCohorts}</p>
              </div>
              <div className="rounded-lg border border-[#23324a] bg-[#0c1729] px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Rows</p>
                <p className="mt-2 text-2xl font-semibold">{loadingProducts ? '...' : totalAvailableRows}</p>
              </div>
            </div>
          </div>
        </section>

        {loadError ? (
          <div className="rounded-lg border border-red-500/70 bg-red-950/60 p-4 text-sm text-red-100">
            {loadError}
          </div>
        ) : null}

        <section className="sovrn-panel p-5 sm:p-7">
          <div className="flex flex-col gap-4 border-b border-[#23324a] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="sovrn-kicker">Data marketplace</p>
              <h2 className="mt-2 text-2xl font-semibold">Choose how you want to source data</h2>
            </div>
            <div className="inline-flex w-full rounded-lg border border-[#2b3d58] bg-[#07101f] p-1 sm:w-auto" role="tablist" aria-label="Marketplace mode">
              <button type="button" role="tab" aria-selected={mode === 'packages'} onClick={() => setMode('packages')} className={`flex-1 rounded-md px-4 py-2.5 text-sm font-semibold sm:flex-none ${mode === 'packages' ? 'bg-[#246bdb] text-white' : 'text-slate-300 hover:text-white'}`}>Packaged datasets</button>
              <button type="button" role="tab" aria-selected={mode === 'builder'} onClick={() => setMode('builder')} className={`flex-1 rounded-md px-4 py-2.5 text-sm font-semibold sm:flex-none ${mode === 'builder' ? 'bg-[#246bdb] text-white' : 'text-slate-300 hover:text-white'}`}>Build a data slice</button>
            </div>
          </div>

          {mode === 'builder' ? <div className="mt-6"><ConnectivityPurchaseBuilder /></div> : (
          <div className="mt-6 space-y-6">
            <div className="rounded-lg border border-[#23324a] bg-[#07101f] p-5">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div><h3 className="text-lg font-semibold">Filter packaged datasets</h3><p className="mt-1 text-sm text-slate-400">Narrow the marketplace without losing sight of available inventory.</p></div>
                <button type="button" onClick={fetchProducts} disabled={loadingProducts} className="shrink-0 rounded-lg border border-[#3b5578] px-3 py-2 text-sm font-semibold text-slate-200 hover:border-[#d4a94f] disabled:opacity-60">Refresh</button>
              </div>
              <DataProductFilters
                search={search}
                category={category}
                geography={geography}
                useCase={useCase}
                refreshFrequency={refreshFrequency}
                aggregationLevel={aggregationLevel}
                privacyLevel={privacyLevel}
                pricingModel={pricingModel}
                minPrice={minPrice}
                maxPrice={maxPrice}
                minQuality={minQuality}
                categories={categories}
                geographies={geographies}
                useCases={useCases}
                refreshFrequencies={refreshFrequencies}
                aggregationLevels={aggregationLevels}
                privacyLevels={privacyLevels}
                pricingModels={pricingModels}
                onChange={(field, value) => {
                  switch (field) {
                    case 'search': setSearch(value); break;
                    case 'category': setCategory(value); break;
                    case 'geography': setGeography(value); break;
                    case 'useCase': setUseCase(value); break;
                    case 'refreshFrequency': setRefreshFrequency(value); break;
                    case 'aggregationLevel': setAggregationLevel(value); break;
                    case 'privacyLevel': setPrivacyLevel(value); break;
                    case 'pricingModel': setPricingModel(value); break;
                    case 'minPrice': setMinPrice(value); break;
                    case 'maxPrice': setMaxPrice(value); break;
                    case 'minQuality': setMinQuality(value); break;
                  }
                }}
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-400">{`Showing ${sortedProducts.length} dataset${sortedProducts.length === 1 ? '' : 's'}`}</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="flex items-center gap-3 text-sm text-gray-300">
                  <span>Sort by</span>
                  <select
                    value={sortKey}
                    onChange={(e) => setSortKey(e.target.value)}
                    className="rounded-lg border border-[#2b3d58] bg-[#07101f] px-4 py-3 text-sm text-white focus:border-[#d4a94f] focus:outline-none"
                  >
                    <option value="relevance">Availability</option>
                    <option value="newest">Newest</option>
                    <option value="price">Price</option>
                    <option value="coverage">Rows</option>
                    <option value="quality">Quality</option>
                  </select>
                </label>
              </div>
            </div>

            {loadingProducts ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-6 h-6 border-2 border-gray-600 border-t-white rounded-full animate-spin" />
              </div>
            ) : sortedProducts.length === 0 ? (
              <EmptyState
                title="No datasets match this view yet"
                body="Live datasets will appear here as soon as enough consented contributor data clears the buyer-safe cohort threshold."
                ctaLabel="Request Custom Dataset"
                ctaHref="/buyer/request-custom-dataset"
              />
            ) : (
              <div className="grid gap-6 lg:grid-cols-2">
                {sortedProducts.map((product) => (
                  <DataProductCard
                    key={product.id}
                    product={product}
                    href={product.href}
                    primaryActionLabel={product.status === 'active' ? 'Open live dataset' : 'View dataset'}
                    requested={false}
                    loading={false}
                    onRequestAccess={() => undefined}
                  />
                ))}
              </div>
            )}
          </div>
          )}
        </section>
      </div>
    </div>
  );
}
