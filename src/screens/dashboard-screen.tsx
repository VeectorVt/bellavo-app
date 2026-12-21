import { Link, Redirect } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { DeliveryCard } from '../components/delivery-card';
import { Icon } from '../components/icon';
import { CourierRadarMap, MetricTile } from '../components/marketplace-widgets';
import {
  AnimatedToggleKnob,
  BreathingFloat,
  FadeInView,
  LiveDot,
  ScalePressable,
  getGreeting,
} from '../components/motion';
import { ProductCard } from '../components/product-card';
import { RouteGuard } from '../components/route-guard';
import { AmbientGlow, WarmBannerGradient } from '../components/surface-glow';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';
import { type UserRole } from '../types/marketplace';

export default function DashboardScreen() {
  return (
    <RouteGuard>
      <DashboardContent />
    </RouteGuard>
  );
}

function DashboardContent() {
  const { session } = useMarketplace();

  if (!session) return <Redirect href="/login" />;

  if (session.role === 'merchant') return <MerchantDashboard />;
  if (session.role === 'courier') return <CourierDashboard />;
  return <CustomerDashboard />;
}

function CustomerDashboard() {
  return <Redirect href="/assistant" />;
}

function MerchantDashboard() {
  const { session, products } = useMarketplace();
  const { theme } = useAppTheme();
  const dark = theme === 'dark';
  const storeProducts = products.filter(
    (product) => product.sellerName === session?.businessName,
  );

  return (
    <AppShell roles={['merchant']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-7 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <FadeInView delay={0} offsetY={10}>
          <RoleEyebrow role="merchant" dark={dark} />
          <View className="flex-row items-start justify-between">
            <View className="flex-1">
              <Text
                className={`text-[26px] font-bold leading-8 ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                {getGreeting()}, {session?.name}.
              </Text>
              <Text
                className={`mt-1 text-xs ${
                  dark ? 'text-muted' : 'text-[#666666]'
                }`}
              >
                Gerencie sua vitrine e divulgue novidades.
              </Text>
            </View>
            <View
              className={`h-11 w-11 items-center justify-center rounded-2xl border ${
                dark
                  ? 'border-white/[0.08] bg-card'
                  : 'border-[#E9E6DF] bg-white'
              }`}
            >
              <Icon name="store" size={20} color="#FF6A00" />
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={80} offsetY={14}>
          <Link href="/products/new" asChild>
            <Pressable
              className="relative mt-5 flex-row items-center justify-between overflow-hidden rounded-2xl px-4 py-4 active:scale-[0.98]"
              style={{
                shadowColor: '#FF6A00',
                shadowOpacity: 0.35,
                shadowRadius: 14,
                shadowOffset: { width: 0, height: 5 },
                elevation: 5,
              }}
            >
              <WarmBannerGradient startColor="#FF7A1A" endColor="#E05200" />
              <View className="flex-row items-center">
                <View className="h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                  <Icon name="plus" size={21} color="#fff" strokeWidth={2.2} />
                </View>
                <View className="ml-3">
                  <Text className="text-sm font-bold text-white">
                    Divulgue um produto
                  </Text>
                  <Text className="mt-0.5 text-[10px] text-orange-100">
                    Apresente sua próxima novidade
                  </Text>
                </View>
              </View>
              <Icon name="arrow-right" size={17} color="#fff" />
            </Pressable>
          </Link>
        </FadeInView>

        <FadeInView delay={110} offsetY={12}>
          <View className="mt-5 flex-row gap-3">
            <MetricTile
              icon="box"
              label="Na vitrine"
              value={storeProducts.length}
              dark={dark}
            />
            <MetricTile
              icon="star"
              label="Avaliação"
              value="4.9"
              accentColor="#F59E0B"
              dark={dark}
            />
          </View>
        </FadeInView>

        <FadeInView delay={140} offsetY={14}>
          <View
            className={`relative mt-6 overflow-hidden rounded-[22px] border p-4 ${
              dark
                ? 'border-white/[0.08] bg-card'
                : 'border-[#E9E6DF] bg-white'
            }`}
            style={
              dark
                ? undefined
                : {
                    shadowColor: '#000',
                    shadowOpacity: 0.05,
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 3 },
                    elevation: 2,
                  }
            }
          >
            <AmbientGlow
              color="#FF6A00"
              opacity={dark ? 0.1 : 0.06}
              cx="88%"
              cy="25%"
              r="55%"
            />
            <Text
              className={`text-[10px] font-semibold tracking-wider ${
                dark ? 'text-muted' : 'text-[#777777]'
              }`}
            >
              PRODUTOS NA SUA VITRINE
            </Text>
            <View className="mt-2 flex-row items-baseline">
              <Text
                className={`text-[32px] font-extrabold tracking-tight ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                {storeProducts.length}
              </Text>
              <Text
                className={`ml-2 text-xs ${
                  dark ? 'text-stone-300' : 'text-[#555555]'
                }`}
              >
                {storeProducts.length === 1
                  ? 'produto publicado'
                  : 'produtos publicados'}
              </Text>
            </View>
            <Text
              className={`mt-1 text-[10px] ${
                dark ? 'text-muted' : 'text-[#777777]'
              }`}
            >
              Os produtos da sua loja aparecem no catálogo Bellavo.
            </Text>
          </View>
        </FadeInView>

        <FadeInView delay={200} offsetY={12}>
          <View className="mb-3 mt-7 flex-row items-center justify-between">
            <View>
              <Text
                className={`text-base font-bold ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                Produtos publicados
              </Text>
              <Text
                className={`mt-1 text-[10px] ${
                  dark ? 'text-muted' : 'text-[#777777]'
                }`}
              >
                Produtos que você publicou
              </Text>
            </View>
            <Link href="/catalog">
              <Text
                className={`text-[10px] font-bold ${
                  dark ? 'text-orange-300' : 'text-[#E05800]'
                }`}
              >
                Ver catálogo →
              </Text>
            </Link>
          </View>

          {storeProducts.length > 0 ? (
            <View className="gap-4">
              {storeProducts.slice(0, 2).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showAddButton={false}
                />
              ))}
            </View>
          ) : (
            <EmptyMessage
              text="Seus produtos publicados aparecerão aqui."
              dark={dark}
            />
          )}
        </FadeInView>
      </ScrollView>
    </AppShell>
  );
}

function CourierDashboard() {
  const {
    session,
    deliveries,
    isAvailableForDeliveries,
    acceptDelivery,
    toggleCourierAvailability,
  } = useMarketplace();
  const { theme } = useAppTheme();
  const dark = theme === 'dark';
  const activeDelivery = deliveries.find(
    (delivery) => delivery.status === 'accepted',
  );
  const openDeliveries = deliveries.filter(
    (delivery) => delivery.status === 'available',
  );
  const canAcceptDelivery = isAvailableForDeliveries && !activeDelivery;

  return (
    <AppShell roles={['courier']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-7 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <FadeInView delay={0} offsetY={10}>
          <RoleEyebrow role="courier" dark={dark} />
          <View className="flex-row items-start justify-between">
            <View className="flex-1">
              <Text
                className={`text-[26px] font-bold leading-8 ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                Olá, {session?.name}.
              </Text>
              <Text
                className={`mt-1 text-xs ${
                  dark ? 'text-muted' : 'text-[#666666]'
                }`}
              >
                Cada entrega movimenta o seu bairro.
              </Text>
            </View>
            <View
              className={`h-11 w-11 items-center justify-center rounded-2xl border ${
                dark
                  ? 'border-white/[0.08] bg-card'
                  : 'border-[#E9E6DF] bg-white'
              }`}
            >
              <Icon name="truck" size={20} color="#FF6A00" />
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={80} offsetY={12}>
          <ScalePressable
            scaleTo={0.98}
            accessibilityRole="switch"
            accessibilityState={{ checked: isAvailableForDeliveries }}
            onPress={toggleCourierAvailability}
            className={`mt-4 flex-row items-center justify-between overflow-hidden rounded-2xl border p-4 ${
              isAvailableForDeliveries
                ? dark
                  ? 'border-emerald-500/30 bg-emerald-500/[0.06]'
                  : 'border-emerald-200 bg-emerald-50/70'
                : dark
                  ? 'border-white/[0.08] bg-white/[0.03]'
                  : 'border-[#E9E6DF] bg-white'
            }`}
          >
            <View className="flex-row items-center">
              <View className="mr-3">
                <LiveDot
                  color={isAvailableForDeliveries ? '#10B981' : '#888783'}
                  size={10}
                  active={isAvailableForDeliveries}
                />
              </View>
              <View>
                <Text
                  className={`text-xs font-bold ${
                    dark ? 'text-white' : 'text-[#242424]'
                  }`}
                >
                  {isAvailableForDeliveries
                    ? 'Disponível para entregas'
                    : 'Em pausa'}
                </Text>
                <Text
                  className={`mt-0.5 text-[10px] ${
                    dark ? 'text-muted' : 'text-[#666666]'
                  }`}
                >
                  Toque para alterar sua disponibilidade
                </Text>
              </View>
            </View>
            <AnimatedToggleKnob
              active={isAvailableForDeliveries}
              activeColor="#10B981"
              inactiveColor={dark ? '#6B6A66' : '#A8A59E'}
              trackActiveBg={
                dark ? 'rgba(16,185,129,0.22)' : 'rgba(16,185,129,0.20)'
              }
              trackInactiveBg={
                dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
              }
            />
          </ScalePressable>
        </FadeInView>

        <FadeInView delay={115} offsetY={12}>
          <View className="mt-5">
            <CourierRadarMap
              online={isAvailableForDeliveries}
              dark={dark}
            >
              {openDeliveries.length > 0 ? (
                <View
                  className={`flex-row items-center justify-between rounded-2xl border px-3 py-2.5 ${
                    dark
                      ? 'border-white/10 bg-[#0C0C0E]/90'
                      : 'border-black/[0.06] bg-white/95'
                  }`}
                >
                  <View>
                    <Text className={`text-[9px] ${dark ? 'text-muted' : 'text-[#777777]'}`}>
                      OPORTUNIDADES AGORA
                    </Text>
                    <Text className={`mt-0.5 text-xs font-bold ${dark ? 'text-white' : 'text-[#242424]'}`}>
                      {openDeliveries.length} pedidos perto de você
                    </Text>
                  </View>
                  <View className="h-9 w-9 items-center justify-center rounded-full bg-accent">
                    <Icon name="navigation" size={16} color="#fff" />
                  </View>
                </View>
              ) : null}
            </CourierRadarMap>
          </View>
          <View className="mt-3 flex-row gap-3">
            <MetricTile
              icon="truck"
              label="Entregas disponíveis"
              value={openDeliveries.length}
              accentColor="#10B981"
              dark={dark}
            />
            <MetricTile
              icon="clock"
              label="Tempo médio"
              value="28 min"
              accentColor="#2770B8"
              dark={dark}
            />
          </View>
        </FadeInView>

        {activeDelivery ? (
          <FadeInView delay={130} offsetY={12}>
            <View className="mb-3 mt-7">
              <Text
                className={`text-base font-bold ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                Sua próxima entrega
              </Text>
              <Text
                className={`mt-1 text-[10px] ${
                  dark ? 'text-muted' : 'text-[#777777]'
                }`}
              >
                Entrega em andamento
              </Text>
            </View>
            <DeliveryCard delivery={activeDelivery} />
            <Link href="/deliveries" asChild>
              <Pressable
                className={`mt-2 flex-row items-center justify-center gap-2 rounded-xl border py-3 active:opacity-80 ${
                  dark
                    ? 'border-white/[0.08] bg-card'
                    : 'border-[#E9E6DF] bg-white'
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    dark ? 'text-orange-200' : 'text-[#E05800]'
                  }`}
                >
                  Acompanhar entrega
                </Text>
                <Icon
                  name="arrow-right"
                  size={15}
                  color={dark ? '#FFB273' : '#E05800'}
                />
              </Pressable>
            </Link>
          </FadeInView>
        ) : null}

        <FadeInView delay={160} offsetY={12}>
          <View className="mb-3 mt-7 flex-row items-center justify-between">
            <View>
              <Text
                className={`text-base font-bold ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                Perto de você
              </Text>
              <Text
                className={`mt-1 text-[10px] ${
                  dark ? 'text-muted' : 'text-[#777777]'
                }`}
              >
                {openDeliveries.length === 0
                  ? 'Novas oportunidades aparecerão aqui'
                  : `${openDeliveries.length} oportunidades disponíveis`}
              </Text>
            </View>
            <Link href="/deliveries">
              <Text
                className={`text-[10px] font-bold ${
                  dark ? 'text-orange-300' : 'text-[#E05800]'
                }`}
              >
                Ver todas →
              </Text>
            </Link>
          </View>

          {canAcceptDelivery && openDeliveries.length > 0 ? (
            <View className="gap-3">
              {openDeliveries.slice(0, 2).map((delivery) => (
                <DeliveryCard
                  key={delivery.id}
                  delivery={delivery}
                  actionLabel="Aceitar entrega"
                  onAction={() => acceptDelivery(delivery.id)}
                />
              ))}
            </View>
          ) : (
            <EmptyMessage
              text={
                activeDelivery
                  ? 'Conclua sua entrega em andamento antes de aceitar outra.'
                  : isAvailableForDeliveries
                    ? 'Novas oportunidades aparecerão aqui quando estiverem disponíveis.'
                    : 'Volte a ficar disponível para encontrar novas entregas.'
              }
              dark={dark}
            />
          )}
        </FadeInView>
      </ScrollView>
    </AppShell>
  );
}

function RoleEyebrow({ role, dark }: { role: UserRole; dark: boolean }) {
  const label =
    role === 'merchant' ? 'PAINEL DO LOJISTA' : 'CENTRAL DE ENTREGAS';

  return (
    <View className="mb-2 flex-row items-center gap-1.5">
      <Icon
        name={role === 'merchant' ? 'store' : 'map-pin'}
        size={12}
        color={dark ? '#FF9D4C' : '#E05800'}
      />
      <Text
        className={`text-[9px] font-bold tracking-[1.6px] ${
          dark ? 'text-orange-300' : 'text-[#E05800]'
        }`}
      >
        {label}
      </Text>
    </View>
  );
}

function EmptyMessage({ text, dark }: { text: string; dark: boolean }) {
  return (
    <View
      className={`relative items-center overflow-hidden rounded-2xl border px-5 py-8 ${
        dark ? 'border-white/[0.08] bg-card' : 'border-[#E9E6DF] bg-white'
      }`}
    >
      <AmbientGlow color="#FF6A00" opacity={dark ? 0.08 : 0.05} cy="35%" r="48%" />
      <BreathingFloat distance={3.5} duration={2800}>
        <View
          className={`h-12 w-12 items-center justify-center rounded-full ${
            dark ? 'bg-white/[0.05]' : 'bg-[#F3F1EC]'
          }`}
        >
          <Icon name="package" size={23} color={dark ? '#9A948A' : '#777777'} />
        </View>
      </BreathingFloat>
      <Text
        className={`mt-3 max-w-[260px] text-center text-xs leading-[18px] ${
          dark ? 'text-stone-300' : 'text-[#555555]'
        }`}
      >
        {text}
      </Text>
    </View>
  );
}
