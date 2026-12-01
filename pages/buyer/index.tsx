import Head from 'next/head';
import Link from 'next/link';

const paths = [
  {
    eyebrow: 'Start here',
    title: 'Explore packaged datasets',
    body: 'Browse ready-to-purchase, consent-backed products with clear coverage, freshness, and privacy treatment.',
    href: '/buyer/marketplace?mode=packages',
    action: 'Browse marketplace',
    accent: 'border-blue-500/60 bg-blue-950/30',
  },
  {
    eyebrow: 'Self-serve',
    title: 'Build a data slice',
    body: 'Filter the live connectivity inventory, inspect buyer-safe cohort rows, and purchase the exact slice you need.',
    href: '/buyer/marketplace?mode=builder',
    action: 'Open data builder',
    accent: 'border-emerald-600/60 bg-emerald-950/20',
  },
];

export default function BuyerPortalPage() {
  return (
    <div className="min-h-screen bg-gray-950 p-4 text-white sm:p-8">
      <Head>
        <title>Buyer Portal | Sovrn</title>
        <meta name="description" content="Discover packaged datasets or build a precise buyer-safe data slice in the Sovrn marketplace." />
      </Head>
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="border-b border-gray-800 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-300">Buyer portal</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Find the data that fits your decision.</h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-gray-400">Sovrn gives buyers two practical routes into the same marketplace: discover a ready-made product or define the data slice you want to purchase.</p>
        </header>

        <section className="grid gap-5 md:grid-cols-2">
          {paths.map((path) => (
            <Link key={path.href} href={path.href} className={`group rounded-lg border p-6 transition hover:-translate-y-0.5 ${path.accent}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">{path.eyebrow}</p>
              <h2 className="mt-4 text-2xl font-semibold">{path.title}</h2>
              <p className="mt-3 max-w-lg leading-6 text-gray-300">{path.body}</p>
              <span className="mt-7 inline-flex text-sm font-semibold text-white group-hover:text-blue-200">{path.action} <span className="ml-2" aria-hidden="true">→</span></span>
            </Link>
          ))}
        </section>

        <section className="grid gap-4 border-t border-gray-800 pt-8 sm:grid-cols-2">
          <Link href="/buyer/dashboard" className="rounded-lg border border-gray-800 bg-gray-900 p-5 hover:border-blue-500">
            <h2 className="font-semibold">Buyer Dashboard</h2><p className="mt-2 text-sm leading-6 text-gray-400">Review requests, approvals, and buyer activity.</p>
          </Link>
          <Link href="/buyer/purchased-data" className="rounded-lg border border-gray-800 bg-gray-900 p-5 hover:border-blue-500">
            <h2 className="font-semibold">Purchased Data</h2><p className="mt-2 text-sm leading-6 text-gray-400">Access data exports and connection details for completed purchases.</p>
          </Link>
        </section>
      </div>
    </div>
  );
}
