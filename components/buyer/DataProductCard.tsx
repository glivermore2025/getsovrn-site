import Link from 'next/link';
import { DataProduct } from '../../lib/types';
import DataQualityPanel from './DataQualityPanel';

interface Props {
  product: DataProduct;
  href?: string;
  primaryActionLabel?: string;
  requested?: boolean;
  onRequestAccess: () => void;
  loading: boolean;
}

export default function DataProductCard({
  product,
  href,
  primaryActionLabel,
  requested,
  onRequestAccess,
  loading,
}: Props) {
  const priceLabel = product.priceCents != null ? `$${(product.priceCents / 100).toFixed(2)}` : 'Request quote';
  const statusLabel = product.status === 'active' ? 'Available' : product.status === 'coming_soon' ? 'Coming soon' : 'Offline';
  const primaryHref = href ?? `/buyer/datasets/${product.slug}`;
  const showRequestButton = product.pricingModel === 'request_quote' || product.pricingModel === 'manual_approval';

  return (
    <div className="sovrn-panel-raised flex flex-col justify-between p-5 transition hover:border-[#3a66b0] sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e2bd6a]">{product.category}</span>
          <span className="rounded-full border border-[#2b3d58] bg-[#0c1729] px-3 py-1 text-xs text-slate-300">{statusLabel}</span>
        </div>
        <h2 className="text-2xl font-semibold text-white mb-3">{product.name}</h2>
        <p className="mb-5 text-sm leading-6 text-slate-300 line-clamp-3">{product.description}</p>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#23324a] bg-[#23324a] text-sm text-slate-300">
          <div className="bg-[#0c1729] p-3">
            <p className="text-xs text-slate-500">Coverage</p>
            <p>{product.geography}</p>
          </div>
          <div className="bg-[#0c1729] p-3">
            <p className="text-xs text-slate-500">Use case</p>
            <p>{product.buyerUseCase}</p>
          </div>
          <div className="bg-[#0c1729] p-3">
            <p className="text-xs text-slate-500">Freshness</p>
            <p>{product.freshnessDate ? new Date(product.freshnessDate).toLocaleDateString() : 'TBD'}</p>
          </div>
          <div className="bg-[#0c1729] p-3">
            <p className="text-xs text-slate-500">Unit price</p>
            <p className="font-semibold text-[#e2bd6a]">{priceLabel}</p>
          </div>
          <div className="bg-[#0c1729] p-3">
            <p className="text-xs text-slate-500">Pricing model</p>
            <p>{product.pricingModel.replaceAll('_', ' ')}</p>
          </div>
          <div className="bg-[#0c1729] p-3">
            <p className="text-xs text-slate-500">Privacy</p>
            <p>{product.privacyLevel}</p>
          </div>
        </div>
        <div className="mb-4">
          <DataQualityPanel product={product} />
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <Link href={primaryHref} className="sovrn-button-primary w-full">
          {primaryActionLabel ?? 'Open Dataset'}
        </Link>
        {showRequestButton ? (
          <button
            type="button"
            onClick={onRequestAccess}
            disabled={loading || requested || product.status !== 'active'}
            className={`w-full rounded-full px-4 py-3 text-sm font-semibold transition ${
              requested || product.status !== 'active'
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-[#d4a94f] text-[#07101f] hover:bg-[#e3c775]'
            }`}
          >
            {requested ? 'Access requested' : loading ? 'Requesting...' : 'Request Access'}
          </button>
        ) : null}
      </div>
    </div>
  );
}
