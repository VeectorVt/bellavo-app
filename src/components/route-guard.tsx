import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';
import { useMarketplace } from '../context/marketplace-context';
import type { UserRole } from '../types/marketplace';

type RouteGuardProps = {
  children: ReactNode;
  roles?: UserRole[];
};

export function RouteGuard({ children, roles }: RouteGuardProps) {
  const { session } = useMarketplace();

  if (!session) return <Redirect href="/login" />;
  if (roles && !roles.includes(session.role)) {
    return <Redirect href="/dashboard" />;
  }

  return children;
}
