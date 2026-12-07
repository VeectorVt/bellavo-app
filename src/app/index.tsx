import { Redirect } from 'expo-router';
import { useMarketplace } from '../context/marketplace-context';

export default function IndexRoute() {
  const { session } = useMarketplace();

  return <Redirect href={session ? '/dashboard' : '/login'} />;
}
