import { Image } from 'expo-image';
import { Text, View } from 'react-native';
import { useAppTheme } from '../context/theme-context';
import type { Delivery } from '../types/marketplace';
import { formatCurrency } from '../types/marketplace';
import { Icon } from './icon';
import { LiveDot, ScalePressable } from './motion';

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
  const { theme } = useAppTheme();
  const dark = theme === 'dark';
  const completed = delivery.status === 'delivered';
  const accepted = delivery.status === 'accepted';

  return (
    <View
      className={`rounded-[20px] border p-4 ${
        accepted
          ? dark
            ? 'border-accent/40 bg-card'
            : 'border-accent/35 bg-white'
          : dark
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
      <View className="flex-row items-center">
        <View
          className={`h-11 w-11 items-center justify-center overflow-hidden rounded-xl ${
            dark ? 'bg-white/[0.06]' : 'bg-[#F3F1EC]'
          }`}
        >
          {completed ? (
            <Icon name="check" size={18} color={dark ? '#80D1A5' : '#059669'} />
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
          <Text
            className={`text-sm font-bold ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            {delivery.merchant}
          </Text>
          <Text
            className={`mt-0.5 text-[10px] ${
              dark ? 'text-muted' : 'text-[#777777]'
            }`}
          >
            Entrega #{delivery.id}
          </Text>
        </View>
        <View
          className={`flex-row items-center gap-1.5 rounded-full px-2.5 py-1 ${
            accepted
              ? dark
                ? 'bg-orange-400/15'
                : 'bg-orange-50'
              : completed
                ? dark
                  ? 'bg-emerald-400/10'
                  : 'bg-emerald-50'
                : dark
                  ? 'bg-white/[0.06]'
                  : 'bg-[#F3F1EC]'
          }`}
        >
          {accepted ? <LiveDot color="#FF6A00" size={6} /> : null}
          <Text
            className={`text-[9px] font-bold ${
              accepted
                ? dark
                  ? 'text-orange-200'
                  : 'text-[#C24B00]'
                : completed
                  ? dark
                    ? 'text-emerald-200'
                    : 'text-emerald-700'
                  : dark
                    ? 'text-stone-300'
                    : 'text-[#555555]'
            }`}
          >
            {statusLabels[delivery.status]}
          </Text>
        </View>
      </View>

      <View
        className={`mt-4 flex-row items-center justify-between border-t pt-3 ${
          dark ? 'border-white/[0.07]' : 'border-[#EFEDE8]'
        }`}
      >
        <View className="flex-row items-center gap-1">
          <Icon name="map-pin" size={14} color={dark ? '#96938B' : '#777777'} />
          <View>
            <Text
              className={`text-[11px] ${
                dark ? 'text-stone-300' : 'text-[#555555]'
              }`}
            >
              {delivery.neighborhood} · {delivery.distance}
            </Text>
            <Text
              className={`mt-0.5 text-[9px] ${
                dark ? 'text-muted' : 'text-[#777777]'
              }`}
            >
              {delivery.estimatedArrival ?? 'Entrega local'} · {delivery.itemCount ?? 1} {(delivery.itemCount ?? 1) === 1 ? 'pedido' : 'pedidos'}
            </Text>
          </View>
        </View>
        <Text
          className={`text-sm font-bold ${
            dark ? 'text-white' : 'text-[#242424]'
          }`}
        >
          {formatCurrency(delivery.fee)}
        </Text>
      </View>

      {actionLabel && onAction ? (
        <ScalePressable
          scaleTo={0.96}
          accessibilityRole="button"
          onPress={onAction}
          className={`mt-4 h-11 flex-row items-center justify-center gap-2 rounded-xl ${
            completed
              ? dark
                ? 'bg-white/[0.05]'
                : 'bg-[#F3F1EC]'
              : 'bg-accent'
          }`}
          style={
            completed
              ? undefined
              : {
                  shadowColor: '#FF6A00',
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: 3,
                }
          }
        >
          <Text
            className={`text-xs font-bold ${
              completed
                ? dark
                  ? 'text-stone-400'
                  : 'text-[#777777]'
                : 'text-white'
            }`}
          >
            {actionLabel}
          </Text>
          {!completed ? (
            <Icon name="arrow-right" size={15} color="#fff" />
          ) : null}
        </ScalePressable>
      ) : null}
    </View>
  );
}
