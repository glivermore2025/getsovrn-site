import Head from 'next/head';
import Link from 'next/link';

export default function Custom404() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-4 py-16 text-center">
      <Head>
        <title>Page Not Found | Sovrn</title>
        <meta name="description" content="The Sovrn page you requested could not be found." />
        <meta name="robots" content="noindex" />
      </Head>
      <section className="max-w-xl rounded-lg border border-gray-800 bg-gray-900 p-8 shadow-xl sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">That page is not here.</h1>
        <p className="mt-4 leading-7 text-gray-300">The link may be outdated, or the page may have moved. Start from the marketplace or return home.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">Return home</Link>
          <Link href="/buyer/marketplace" className="rounded-full border border-gray-700 px-5 py-3 text-sm font-semibold text-white hover:border-blue-400">Browse marketplace</Link>
        </div>
      </section>
    </div>
  );
}
