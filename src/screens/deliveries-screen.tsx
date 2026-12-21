import { ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { DeliveryCard } from '../components/delivery-card';
import { Icon } from '../components/icon';
import { BreathingFloat, FadeInView, LiveDot } from '../components/motion';
import { CourierRadarMap } from '../components/marketplace-widgets';
import { AmbientGlow } from '../components/surface-glow';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';

export default function DeliveriesScreen() {
  const {
    deliveries,
    isAvailableForDeliveries,
    acceptDelivery,
    completeDelivery,
  } = useMarketplace();
  const { theme } = useAppTheme();
  const dark = theme === 'dark';
  const available = deliveries.filter(
    (delivery) => delivery.status === 'available',
  );
  const active = deliveries.filter((delivery) => delivery.status === 'accepted');
  const completed = deliveries.filter(
    (delivery) => delivery.status === 'delivered',
  );

  return (
    <AppShell roles={['courier']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-7 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <FadeInView delay={0} offsetY={10}>
          <View className="mb-2 flex-row items-center gap-1.5">
            <Icon
              name="delivery"
              size={13}
              color={dark ? '#FF9D4C' : '#E05800'}
            />
            <Text
              className={`text-[9px] font-bold tracking-[1.6px] ${
                dark ? 'text-orange-300' : 'text-[#E05800]'
              }`}
            >
              SUA REGIÃO
            </Text>
          </View>
          <Text
            className={`text-[26px] font-bold tracking-tight ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            Central de entregas
          </Text>
          <Text
            className={`mt-1.5 text-xs leading-[18px] ${
              dark ? 'text-muted' : 'text-[#666666]'
            }`}
          >
            Acompanhe pedidos em andamento e encontre oportunidades na sua
            região.
          </Text>
        </FadeInView>

        <FadeInView delay={40} offsetY={12}>
          <View className="mt-5">
            <CourierRadarMap
              online={isAvailableForDeliveries}
              dark={dark}
            >
              <View
                className={`flex-row items-center justify-between rounded-2xl border px-3 py-2.5 ${
                  dark
                    ? 'border-white/10 bg-[#0C0C0E]/90'
                    : 'border-black/[0.06] bg-white/95'
                }`}
              >
                <View>
                  <Text className={`text-[9px] ${dark ? 'text-muted' : 'text-[#777777]'}`}>
                    SUA ÁREA
                  </Text>
                  <Text className={`mt-0.5 text-xs font-bold ${dark ? 'text-white' : 'text-[#242424]'}`}>
                    Pinheiros · Vila Madalena · Perdizes
                  </Text>
                </View>
              </View>
            </CourierRadarMap>
          </View>
        </FadeInView>

        {active.length > 0 ? (
          <FadeInView delay={60} offsetY={12}>
            <DeliverySection
              title="Em andamento"
              subtitle="Suas próximas entregas"
              deliveries={active}
              action={(id) => completeDelivery(id)}
              actionLabel="Marcar como entregue"
              dark={dark}
              live
            />
          </FadeInView>
        ) : null}

        <FadeInView delay={110} offsetY={12}>
          <DeliverySection
            title="Disponíveis"
            subtitle={
              isAvailableForDeliveries
                ? active.length > 0
                  ? 'Conclua sua entrega em andamento primeiro'
                  : available.length > 0
                    ? `${available.length} oportunidades disponíveis`
                    : 'Novas oportunidades aparecerão aqui'
                : 'Você está em pausa'
            }
            deliveries={
              isAvailableForDeliveries && active.length === 0 ? available : []
            }
            action={
              isAvailableForDeliveries && active.length === 0
                ? (id) => acceptDelivery(id)
                : undefined
            }
            actionLabel={
              isAvailableForDeliveries && active.length === 0
                ? 'Aceitar entrega'
                : undefined
            }
            emptyText={
              active.length > 0
                ? 'Conclua sua entrega atual antes de aceitar outro pedido.'
                : isAvailableForDeliveries
                  ? 'Novas oportunidades aparecerão aqui quando estiverem disponíveis.'
                  : 'Fique disponível para receber novas oportunidades.'
            }
            dark={dark}
          />
        </FadeInView>

        <FadeInView delay={170} offsetY={12}>
          <DeliverySection
            title="Concluídas"
            subtitle="Seu histórico recente"
            deliveries={completed}
            emptyText="As entregas concluídas aparecerão aqui."
            dark={dark}
          />
        </FadeInView>
      </ScrollView>
    </AppShell>
  );
}

function DeliverySection({
  title,
  subtitle,
  deliveries,
  action,
  actionLabel,
  emptyText,
  dark,
  live = false,
}: {
  title: string;
  subtitle: string;
  deliveries: ReturnType<typeof useMarketplace>['deliveries'];
  action?: (deliveryId: string) => void;
  actionLabel?: string;
  emptyText?: string;
  dark: boolean;
  live?: boolean;
}) {
  return (
    <View className="mt-6">
      <View className="mb-3">
        <View className="flex-row items-center gap-2">
          {live ? <LiveDot color="#FF6A00" size={7} /> : null}
          <Text
            className={`text-base font-bold ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            {title}
          </Text>
        </View>
        <Text
          className={`mt-1 text-[10px] ${
            dark ? 'text-muted' : 'text-[#777777]'
          }`}
        >
          {subtitle}
        </Text>
      </View>

      {deliveries.length > 0 ? (
        <View className="gap-3">
          {deliveries.map((delivery) => (
            <DeliveryCard
              key={delivery.id}
              delivery={delivery}
              actionLabel={actionLabel}
              onAction={action ? () => action(delivery.id) : undefined}
            />
          ))}
        </View>
      ) : (
        <View
          className={`relative items-center overflow-hidden rounded-2xl border px-5 py-6 ${
            dark ? 'border-white/[0.08] bg-card' : 'border-[#E9E6DF] bg-white'
          }`}
        >
          <AmbientGlow
            color="#FF6A00"
            opacity={dark ? 0.06 : 0.04}
            cy="35%"
            r="48%"
          />
          <BreathingFloat distance={3} duration={2900}>
            <Icon
              name="package"
              size={22}
              color={dark ? '#8F8A80' : '#888888'}
            />
          </BreathingFloat>
          <Text
            className={`mt-2 text-center text-[11px] leading-[17px] ${
              dark ? 'text-muted' : 'text-[#666666]'
            }`}
          >
            {emptyText}
          </Text>
        </View>
      )}
    </View>
  );
}
