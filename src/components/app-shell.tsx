import { Link, usePathname } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../context/cart-context';

const navigationItems = [
  { href: '/', icon: '⌂', label: 'Início' },
  { href: '/catalog', icon: '⌕', label: 'Explorar' },
  { href: '/cart', icon: '▢', label: 'Sacola' },
  { href: '/profile', icon: '♙', label: 'Perfil' },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { itemCount } = useCart();

  return (
    <SafeAreaView className="flex-1 bg-ink">
      <View className="h-[66px] flex-row items-center justify-between px-5">
        <View>
          <Text className="text-[33px] font-black italic leading-9 tracking-[-1.7px] text-accent">
            Bellavo
          </Text>
          <View className="-mt-1 h-2 w-11 self-center rounded-full border-b-[3px] border-accent" />
        </View>
        <Link href="/profile" asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir perfil"
            className="h-11 w-11 items-center justify-center rounded-full border border-orange-900"
          >
            <Text className="text-2xl leading-7 text-white">♙</Text>
          </Pressable>
        </Link>
      </View>

      <View className="flex-1">{children}</View>

      <View className="min-h-[64px] flex-row items-center justify-around border-t border-stroke bg-ink px-2">
        {navigationItems.map((item) => {
          const active = pathname === item.href;
          const labelClass = active ? 'text-accent' : 'text-muted';

          return (
            <Link key={item.href} href={item.href} asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={item.label}
                accessibilityState={{ selected: active }}
                className="min-w-[64px] items-center justify-center gap-0.5 py-2"
              >
                <View className="relative">
                  <Text className={`text-xl ${labelClass}`}>{item.icon}</Text>
                  {item.href === '/cart' && itemCount > 0 ? (
                    <View className="absolute -right-2 -top-1 min-w-4 items-center rounded-full bg-accent px-1">
                      <Text className="text-[9px] font-extrabold text-white">
                        {itemCount}
                      </Text>
                    </View>
                  ) : null}
                </View>
                <Text className={`text-[10px] font-semibold ${labelClass}`}>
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
