import type { GetServerSideProps } from 'next';

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.write(`User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /dashboard\nDisallow: /profile\nDisallow: /login\nDisallow: /signup\nDisallow: /forgot-password\nDisallow: /reset\nSitemap: https://getsovrn.com/sitemap.xml\n`);
  res.end();
  return { props: {} };
};

export default function Robots() {
  return null;
}
