// /pages/cancel.tsx
import Head from 'next/head';
import Link from 'next/link';

export default function Cancel() {
  return (
    <div className="sovrn-shell flex min-h-[70vh] items-center justify-center px-4 py-10 sm:px-6">
      <Head>
        <title>Purchase Cancelled – Sovrn</title>
      </Head>
      <section className="sovrn-panel-raised max-w-lg p-6 text-center sm:p-8">
        <p className="sovrn-kicker">Checkout paused</p>
        <h1 className="mt-3 text-3xl font-bold">Purchase cancelled.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          No charge was completed. You can revisit the marketplace and pick up whenever you&apos;re ready.
        </p>
        <Link href="/buyer/marketplace" className="sovrn-button-primary mt-6">
          Return to marketplace
        </Link>
      </section>
    </div>
  );
}
