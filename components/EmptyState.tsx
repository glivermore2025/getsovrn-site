import Link from 'next/link';

interface EmptyStateProps {
  title: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function EmptyState({ title, body, ctaLabel, ctaHref, secondaryLabel, secondaryHref }: EmptyStateProps) {
  return (
    <div className="sovrn-panel border-dashed p-7 text-center sm:p-10">
      <p className="sovrn-kicker">Nothing here yet</p>
      <h2 className="mt-3 text-xl font-semibold text-white sm:text-2xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">{body}</p>
      {ctaLabel && ctaHref ? (
        <Link href={ctaHref} className="sovrn-button-primary mt-6">
          {ctaLabel}
        </Link>
      ) : null}
      {secondaryLabel && secondaryHref ? (
        <div className="mt-5">
          <Link href={secondaryHref} className="text-sm font-medium text-slate-300 transition hover:text-[#e2bd6a]">
            {secondaryLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
