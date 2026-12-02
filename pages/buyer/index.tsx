import Head from 'next/head';
import Link from 'next/link';

const paths = [
  {
    eyebrow: 'Start here',
    title: 'Explore packaged datasets',
    body: 'Browse ready-to-purchase, consent-backed products with clear coverage, freshness, and privacy treatment.',
    href: '/buyer/marketplace?mode=packages',
    action: 'Browse marketplace',
    accent: 'border-[#3a66b0] bg-[#102340]',
  },
  {
    eyebrow: 'Self-serve',
    title: 'Build a data slice',
    body: 'Filter the live connectivity inventory, inspect buyer-safe cohort rows, and purchase the exact slice you need.',
    href: '/buyer/marketplace?mode=builder',
    action: 'Open data builder',
    accent: 'border-[#d4a94f]/60 bg-[#281f10]',
  },
];

export default function BuyerPortalPage() {
  return (
    <div className="sovrn-shell p-4 sm:p-8">
      <Head>
        <title>Buyer Portal | Sovrn</title>
        <meta name="description" content="Discover packaged datasets or build a precise buyer-safe data slice in the Sovrn marketplace." />
      </Head>
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="grid gap-6 border-b border-[#23324a] pb-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="sovrn-kicker">Buyer workspace</p>
            <div className="sovrn-gold-rule mt-3" />
            <h1 className="mt-5 text-3xl font-bold sm:text-4xl">Source decision-ready data.</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">Discover a ready-made product or define a buyer-safe slice from live contributor inventory.</p>
          </div>
          <Link href="/buyer/purchased-data" className="sovrn-button-secondary whitespace-nowrap">Purchased data</Link>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {paths.map((path) => (
            <Link key={path.href} href={path.href} className={`group border p-6 transition hover:-translate-y-0.5 ${path.accent}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">{path.eyebrow}</p>
              <h2 className="mt-5 text-2xl font-semibold">{path.title}</h2>
              <p className="mt-3 max-w-lg leading-6 text-slate-300">{path.body}</p>
              <span className="mt-8 inline-flex items-center text-sm font-bold text-white group-hover:text-[#f3d98e]">{path.action} <span className="ml-2" aria-hidden="true">→</span></span>
            </Link>
          ))}
        </section>

        <section className="grid gap-px overflow-hidden border border-[#23324a] bg-[#23324a] sm:grid-cols-2">
          <Link href="/buyer/dashboard" className="bg-[#0c1729] p-5 transition hover:bg-[#102340]">
            <h2 className="font-semibold">Buyer Dashboard</h2><p className="mt-2 text-sm leading-6 text-slate-400">Review requests, approvals, and buyer activity.</p>
          </Link>
          <Link href="/buyer/purchased-data" className="bg-[#0c1729] p-5 transition hover:bg-[#102340]">
            <h2 className="font-semibold">Purchased Data</h2><p className="mt-2 text-sm leading-6 text-slate-400">Access data exports and connection details for completed purchases.</p>
          </Link>
        </section>
      </div>
    </div>
  );
}
