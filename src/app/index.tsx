import { Redirect } from 'expo-router';
import { useMarketplace } from '../context/marketplace-context';

export default function IndexRoute() {
  const { session } = useMarketplace();

  if (!session) return <Redirect href="/login" />;

  return (
    <Redirect
      href={
        session.role === 'customer'
          ? '/assistant'
          : '/dashboard'
      }
    />
  );
}
