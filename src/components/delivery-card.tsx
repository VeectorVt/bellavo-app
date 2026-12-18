import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import type { Delivery } from '../types/marketplace';
import { formatCurrency } from '../types/marketplace';
import { Icon } from './icon';

type DeliveryCardProps = {
  delivery: Delivery;
  actionLabel?: string;
  onAction?: () => void;
};

const statusLabels = {
  available: 'Disponível',
  accepted: 'Em andamento',
  delivered: 'Concluída',
};

export function DeliveryCard({
  delivery,
  actionLabel,
  onAction,
}: DeliveryCardProps) {
  const completed = delivery.status === 'delivered';

  return (
    <View className="rounded-[20px] border border-white/[0.08] bg-card p-4">
      <View className="flex-row items-center">
        <View className="h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white/[0.06]">
          {completed ? (
            <Icon name="check" size={18} color="#80D1A5" />
          ) : (
            <Image
              source={{ uri: delivery.imageUrl }}
              contentFit="cover"
              cachePolicy="memory-disk"
              style={{ width: '100%', height: '100%' }}
            />
          )}
        </View>
        <View className="ml-3 flex-1">
          <Text className="text-sm font-bold text-white">{delivery.merchant}</Text>
          <Text className="mt-0.5 text-[10px] text-muted">
            Entrega #{delivery.id}
          </Text>
        </View>
        <Text
          className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${
            delivery.status === 'accepted'
              ? 'bg-orange-400/10 text-orange-200'
              : completed
                ? 'bg-emerald-400/10 text-emerald-200'
                : 'bg-white/[0.06] text-stone-300'
          }`}
        >
          {statusLabels[delivery.status]}
        </Text>
      </View>

      <View className="mt-4 flex-row items-center justify-between border-t border-white/[0.07] pt-3">
        <View className="flex-row items-center gap-1">
          <Icon name="map-pin" size={14} color="#96938B" />
          <Text className="text-[11px] text-stone-300">
            {delivery.neighborhood} · {delivery.distance}
          </Text>
        </View>
        <Text className="text-sm font-bold text-white">
          {formatCurrency(delivery.fee)}
        </Text>
      </View>

      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          className={`mt-4 h-11 flex-row items-center justify-center gap-2 rounded-xl ${
            completed ? 'bg-white/[0.05]' : 'bg-accent active:opacity-80'
          }`}
        >
          <Text
            className={`text-xs font-bold ${
              completed ? 'text-stone-400' : 'text-white'
            }`}
          >
            {actionLabel}
          </Text>
          {!completed ? (
            <Icon name="arrow-right" size={15} color="#fff" />
          ) : null}
        </Pressable>
      ) : null}
    </View>
  );
}
