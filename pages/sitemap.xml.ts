import type { GetServerSideProps } from 'next';

const publicPaths = [
  '/',
  '/for-consumers',
  '/for-buyers',
  '/buyer',
  '/buyer/marketplace',
  '/buyer/data-purchasing',
  '/buyer/request-custom-dataset',
  '/faq',
  '/privacy',
  '/terms',
  '/account-deletion',
  '/data-rights',
  '/connectivity',
  '/market',
];

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const lastModified = new Date().toISOString();
  const urls = publicPaths
    .map((path) => `  <url><loc>https://getsovrn.com${path}</loc><lastmod>${lastModified}</lastmod></url>`)
    .join('\n');

  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.write(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`);
  res.end();
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
