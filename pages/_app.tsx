import type { AppProps } from 'next/app';
import { AuthProvider } from '../lib/authContext'; // ✅ make sure this path is correct
import Layout from '../components/Layout'; // ✅ assuming your layout is in /components
import CookieBanner from '../components/CookieBanner';
import PageLoadingIndicator from '../components/PageLoadingIndicator';
import PrivacyNotice from '../components/PrivacyNotice';
import '../styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <PageLoadingIndicator />
      <Layout>
        <Component {...pageProps} />
      </Layout>
      <CookieBanner />
      <PrivacyNotice />
    </AuthProvider>
  );
}
