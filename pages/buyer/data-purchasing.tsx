import type { GetServerSideProps } from 'next';

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: '/buyer/marketplace?mode=builder',
    permanent: false,
  },
});

export default function DataPurchasingRedirect() {
  return null;
}
