import { ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { DeliveryCard } from '../components/delivery-card';
import { Icon } from '../components/icon';
import { useMarketplace } from '../context/marketplace-context';

export default function DeliveriesScreen() {
  const {
    deliveries,
    isAvailableForDeliveries,
    acceptDelivery,
    completeDelivery,
  } = useMarketplace();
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
        <View className="mb-2 flex-row items-center gap-1.5">
          <Icon name="delivery" size={13} color="#FF9D4C" />
          <Text className="text-[9px] font-bold tracking-[1.6px] text-orange-300">
            SUA REGIÃO
          </Text>
        </View>
        <Text className="text-[26px] font-bold tracking-tight text-white">
          Central de entregas
        </Text>
        <Text className="mt-1.5 text-xs leading-[18px] text-muted">
          Acompanhe pedidos em andamento e encontre oportunidades na sua região.
        </Text>

        {active.length > 0 ? (
          <DeliverySection
            title="Em andamento"
            subtitle="Suas próximas entregas"
            deliveries={active}
            action={(id) => completeDelivery(id)}
            actionLabel="Marcar como entregue"
          />
        ) : null}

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
        />

        <DeliverySection
          title="Concluídas"
          subtitle="Seu histórico recente"
          deliveries={completed}
          emptyText="As entregas concluídas aparecerão aqui."
        />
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
}: {
  title: string;
  subtitle: string;
  deliveries: ReturnType<typeof useMarketplace>['deliveries'];
  action?: (deliveryId: string) => void;
  actionLabel?: string;
  emptyText?: string;
}) {
  return (
    <View className="mt-6">
      <View className="mb-3">
        <Text className="text-base font-bold text-white">{title}</Text>
        <Text className="mt-1 text-[10px] text-muted">{subtitle}</Text>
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
        <View className="items-center rounded-2xl border border-white/[0.08] bg-card px-5 py-6">
          <Icon name="package" size={21} color="#8F8A80" />
          <Text className="mt-2 text-center text-[11px] leading-[17px] text-muted">
            {emptyText}
          </Text>
        </View>
      )}
    </View>
  );
}
