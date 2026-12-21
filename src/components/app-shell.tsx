import { Link, Redirect, usePathname } from 'expo-router';
import type { ReactNode } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';
import { roleDefinitions, type UserRole } from '../types/marketplace';
import { Icon, type IconName } from './icon';
import {
  AnimatedRotateIcon,
  LiveDot,
  PopOnChange,
  ScalePressable,
} from './motion';
import { RouteGuard } from './route-guard';
import { AmbientGlow } from './surface-glow';

type AppShellProps = {
  children: ReactNode;
  roles?: UserRole[];
};

type AppRoute =
  | '/dashboard'
  | '/assistant'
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
    { href: '/assistant', icon: 'sparkles', label: 'IA Bellavo' },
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
  const { theme, toggleTheme } = useAppTheme();
  const dark = theme === 'dark';

  if (!session) return <Redirect href="/login" />;

  const role = roleDefinitions.find((definition) => definition.id === session.role);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <SafeAreaView className={`flex-1 ${dark ? 'bg-ink' : 'bg-[#F7F7F5]'}`}>
      <View
        className={`relative h-[68px] flex-row items-center justify-between overflow-hidden border-b px-5 ${
          dark ? 'border-white/[0.06] bg-ink' : 'border-[#E9E6DF] bg-white'
        }`}
        style={
          dark
            ? undefined
            : {
                shadowColor: '#000',
                shadowOpacity: 0.04,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 2 },
                elevation: 2,
              }
        }
      >
        <View
          pointerEvents="none"
          style={{ position: 'absolute', left: -40, top: -50, width: 200, height: 150 }}
        >
          <AmbientGlow
            color="#FF6A00"
            opacity={dark ? 0.14 : 0.09}
            cx="40%"
            cy="50%"
            r="55%"
          />
        </View>

        <Link href="/dashboard" asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ir para o início"
            className="active:opacity-80"
          >
            <View>
              <Text
                className={`text-[27px] font-black italic leading-8 tracking-[-1.6px] ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                bellavo
                <Text className="text-accent">.</Text>
              </Text>
              <View className="-mt-0.5 flex-row items-center gap-1.5">
                <LiveDot color="#FF6A00" size={5} />
                <Text
                  className={`text-[8px] font-semibold tracking-[2.2px] ${
                    dark ? 'text-muted' : 'text-[#777777]'
                  }`}
                >
                  {role?.shortTitle.toUpperCase()}
                </Text>
              </View>
            </View>
          </Pressable>
        </Link>

        <View className="flex-row items-center gap-2">
          <ScalePressable
            scaleTo={0.9}
            accessibilityRole="button"
            accessibilityLabel={
              dark ? 'Ativar tema claro' : 'Ativar tema escuro'
            }
            accessibilityState={{ selected: dark }}
            onPress={toggleTheme}
            className={`h-10 w-10 items-center justify-center rounded-full border ${
              dark
                ? 'border-white/10 bg-white/[0.04]'
                : 'border-[#E8E5E0] bg-[#FAF9F7]'
            }`}
          >
            <AnimatedRotateIcon stateKey={theme}>
              <Icon
                name={dark ? 'sun' : 'moon'}
                size={18}
                color={dark ? '#FFC283' : '#555555'}
                fill={dark ? 'rgba(255,194,131,0.18)' : 'none'}
              />
            </AnimatedRotateIcon>
          </ScalePressable>
          <Link href="/profile" asChild>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Abrir perfil"
              className={`h-10 w-10 items-center justify-center rounded-full border active:scale-95 ${
                dark
                  ? 'border-white/10 bg-white/[0.04]'
                  : 'border-[#E8E5E0] bg-[#FAF9F7]'
              }`}
            >
              <Icon
                name="user"
                size={19}
                color={dark ? '#E7E2D9' : '#555555'}
              />
            </Pressable>
          </Link>
        </View>
      </View>

      <View className="w-full max-w-3xl flex-1 self-center">{children}</View>

      <View
        className={`min-h-[66px] flex-row items-center justify-around border-t px-2 ${
          dark ? 'border-white/[0.08] bg-panel' : 'border-[#E9E6DF] bg-white'
        }`}
        style={
          dark
            ? undefined
            : {
                shadowColor: '#000',
                shadowOpacity: 0.05,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: -2 },
                elevation: 6,
              }
        }
      >
        {navigationByRole[session.role].map((item) => {
          const active =
            pathname === item.href ||
            (item.href === '/dashboard' && pathname === '/assistant') ||
            (item.href !== '/dashboard' && pathname.startsWith(item.href));
          const color = active
            ? '#FF6A00'
            : dark
              ? '#797873'
              : '#777777';

          return (
            <Link key={item.label} href={item.href} asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={item.label}
                accessibilityState={{ selected: active }}
                className="min-w-[74px] items-center justify-center gap-1 pb-2 pt-0 active:opacity-80"
              >
                <View
                  style={{
                    width: 28,
                    height: 3,
                    marginBottom: 3,
                    borderBottomLeftRadius: 3,
                    borderBottomRightRadius: 3,
                    backgroundColor: active ? '#FF6A00' : 'transparent',
                  }}
                />
                <View
                  className={`relative h-8 w-12 items-center justify-center rounded-full ${
                    active
                      ? dark
                        ? 'bg-accent/15'
                        : 'bg-accent/10'
                      : 'bg-transparent'
                  }`}
                >
                  <Icon
                    name={item.icon}
                    size={20}
                    color={color}
                    strokeWidth={active ? 2.1 : 1.75}
                  />
                  {item.href === '/cart' && cartCount > 0 ? (
                    <PopOnChange
                      value={cartCount}
                      wrapperStyle={{
                        position: 'absolute',
                        right: 2,
                        top: -2,
                      }}
                      className="min-w-[18px] items-center justify-center rounded-full bg-accent px-1 py-[1px]"
                      style={
                        Platform.OS === 'web'
                          ? { boxShadow: '0 2px 6px rgba(255,106,0,0.4)' }
                          : {
                              shadowColor: '#FF6A00',
                              shadowOpacity: 0.45,
                              shadowRadius: 4,
                              shadowOffset: { width: 0, height: 1 },
                              elevation: 3,
                            }
                      }
                    >
                      <Text className="text-[9px] font-black text-white">
                        {cartCount}
                      </Text>
                    </PopOnChange>
                  ) : null}
                </View>
                <Text
                  className={`text-[10px] ${
                    active
                      ? dark
                        ? 'font-bold text-orange-300'
                        : 'font-bold text-[#E05800]'
                      : dark
                        ? 'font-semibold text-muted'
                        : 'font-semibold text-[#777777]'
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
