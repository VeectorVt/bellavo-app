import { Link, Redirect, usePathname } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMarketplace } from '../context/marketplace-context';
import { roleDefinitions, type UserRole } from '../types/marketplace';
import { Icon, type IconName } from './icon';
import { RouteGuard } from './route-guard';

type AppShellProps = {
  children: ReactNode;
  roles?: UserRole[];
};

type AppRoute =
  | '/dashboard'
  | '/catalog'
  | '/cart'
  | '/profile'
  | '/products/new'
  | '/deliveries';

const navigationByRole: Record<
  UserRole,
  { href: AppRoute; icon: IconName; label: string }[]
> = {
  customer: [
    { href: '/dashboard', icon: 'home', label: 'Início' },
    { href: '/catalog', icon: 'compass', label: 'Explorar' },
    { href: '/cart', icon: 'bag', label: 'Sacola' },
    { href: '/profile', icon: 'user', label: 'Perfil' },
  ],
  merchant: [
    { href: '/dashboard', icon: 'home', label: 'Resumo' },
    { href: '/catalog', icon: 'box', label: 'Produtos' },
    { href: '/products/new', icon: 'plus', label: 'Publicar' },
    { href: '/profile', icon: 'user', label: 'Perfil' },
  ],
  courier: [
    { href: '/dashboard', icon: 'home', label: 'Início' },
    { href: '/deliveries', icon: 'truck', label: 'Entregas' },
    { href: '/profile', icon: 'user', label: 'Perfil' },
  ],
};

export function AppShell({ children, roles }: AppShellProps) {
  return (
    <RouteGuard roles={roles}>
      <AppShellContent>{children}</AppShellContent>
    </RouteGuard>
  );
}

function AppShellContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { session, cartItems } = useMarketplace();

  if (!session) return <Redirect href="/login" />;

  const role = roleDefinitions.find((definition) => definition.id === session.role);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <SafeAreaView className="flex-1 bg-ink">
      <View className="h-[68px] flex-row items-center justify-between border-b border-white/[0.06] px-5">
        <Link href="/dashboard" asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ir para o início"
          >
            <View>
              <Text className="text-[27px] font-black italic leading-8 tracking-[-1.6px] text-white">
                bellavo
                <Text className="text-accent">.</Text>
              </Text>
              <Text className="-mt-0.5 text-[8px] font-semibold tracking-[2.4px] text-muted">
                {role?.shortTitle.toUpperCase()} · MODO DEMO
              </Text>
            </View>
          </Pressable>
        </Link>

        <Link href="/profile" asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir perfil"
            className="h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]"
          >
            <Icon name="user" size={19} color="#E7E2D9" />
          </Pressable>
        </Link>
      </View>

      <View className="w-full max-w-3xl flex-1 self-center">{children}</View>

      <View className="min-h-[65px] flex-row items-center justify-around border-t border-white/[0.08] bg-ink px-2">
        {navigationByRole[session.role].map((item) => {
          const active =
            pathname === item.href ||
            (item.href === '/dashboard' && pathname === '/assistant') ||
            (item.href !== '/dashboard' && pathname.startsWith(item.href));
          const color = active ? '#FF7A1A' : '#797873';

          return (
            <Link key={item.label} href={item.href} asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={item.label}
                accessibilityState={{ selected: active }}
                className="min-w-[72px] items-center justify-center gap-1 py-2"
              >
                <View className="relative">
                  <Icon name={item.icon} size={20} color={color} />
                  {item.href === '/cart' && cartCount > 0 ? (
                    <View className="absolute -right-2 -top-1 min-w-4 items-center rounded-full bg-accent px-1">
                      <Text className="text-[9px] font-bold text-white">
                        {cartCount}
                      </Text>
                    </View>
                  ) : null}
                </View>
                <Text
                  className={`text-[10px] font-semibold ${
                    active ? 'text-orange-300' : 'text-muted'
                  }`}
                >
                  {item.label}
                </Text>
              </Pressable>
            </Link>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
