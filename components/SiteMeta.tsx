import Head from 'next/head';
import { useRouter } from 'next/router';

const siteUrl = 'https://getsovrn.com';
const defaultDescription =
  'Sovrn is a consent-backed data marketplace for privacy-safe, aggregated datasets and transparent contributor controls.';

const metadataByPath: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Sovrn | Consent-backed data marketplace',
    description:
      'Sovrn connects contributor-controlled data with privacy-safe, aggregated datasets for responsible buyers.',
  },
  '/for-consumers': {
    title: 'For Contributors | Sovrn',
    description: 'Learn how Sovrn gives contributors transparent controls over consented data participation.',
  },
  '/for-buyers': {
    title: 'For Buyers | Sovrn',
    description: 'Explore privacy-safe, aggregated datasets built from explicit contributor consent.',
  },
  '/buyer/marketplace': {
    title: 'Buyer Marketplace | Sovrn',
    description: 'Browse privacy-safe data products and request access to consent-backed aggregated datasets.',
  },
  '/buyer/data-purchasing': {
    title: 'Purchase Data | Sovrn',
    description: 'Preview eligible aggregated data, select filters, and purchase buyer-safe data products.',
  },
  '/buyer/purchased-data': {
    title: 'Purchased Data | Sovrn',
    description: 'Access purchased Sovrn datasets through secure JSON export and API options.',
  },
  '/buyer/request-custom-dataset': {
    title: 'Request a Custom Dataset | Sovrn',
    description: 'Tell Sovrn about your data requirements and request a custom privacy-safe dataset.',
  },
  '/faq': {
    title: 'FAQ | Sovrn',
    description: 'Find answers about Sovrn data purchases, exports, API access, consent, and privacy.',
  },
  '/privacy': {
    title: 'Privacy Policy | Sovrn',
    description: 'Learn how Sovrn handles consented data, privacy-safe aggregation, and account controls.',
  },
  '/terms': {
    title: 'Terms of Service | Sovrn',
    description: 'Review the terms for using Sovrn as a contributor or buyer.',
  },
  '/account-deletion': {
    title: 'Account Deletion | Sovrn',
    description: 'Learn how to delete your Sovrn account and manage associated data.',
  },
  '/thank-you': {
    title: 'Thank You | Sovrn',
    description: 'Your interest has been received by Sovrn.',
  },
};

function isPrivateRoute(pathname: string) {
  return (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/profile') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/signup') ||
    pathname.startsWith('/forgot-password') ||
    pathname.startsWith('/reset') ||
    pathname.startsWith('/success') ||
    pathname.startsWith('/cancel')
  );
}

export default function SiteMeta() {
  const router = useRouter();
  const pathname = router.pathname;
  const metadata = metadataByPath[pathname] ?? {
    title: 'Sovrn | Privacy-safe data marketplace',
    description: defaultDescription,
  };
  const canonicalPath = pathname === '/' ? '' : pathname.replace(/\[.*?\]/g, '');
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const noIndex = isPrivateRoute(pathname);

  return (
    <Head>
      <title key="title">{metadata.title}</title>
      <meta key="description" name="description" content={metadata.description} />
      <meta key="robots" name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <link key="canonical" rel="canonical" href={canonicalUrl} />
      <link key="icon" rel="icon" href="/favicon.ico" />
      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:title" property="og:title" content={metadata.title} />
      <meta key="og:description" property="og:description" content={metadata.description} />
      <meta key="og:url" property="og:url" content={canonicalUrl} />
      <meta key="og:image" property="og:image" content={`${siteUrl}/logo.png`} />
      <meta key="og:image:alt" property="og:image:alt" content="Sovrn logo" />
      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:title" name="twitter:title" content={metadata.title} />
      <meta key="twitter:description" name="twitter:description" content={metadata.description} />
      <meta key="twitter:image" name="twitter:image" content={`${siteUrl}/logo.png`} />
    </Head>
  );
}
