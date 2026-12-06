import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

type ProductCardProps = {
  onAdd: () => void;
};

export function ProductCard({ onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <View className="mt-2 overflow-hidden rounded-[19px] border border-stroke bg-panel">
      <View className="h-44 bg-stone-900">
        {!imageFailed ? (
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
            }}
            onError={() => setImageFailed(true)}
            resizeMode="cover"
            className="h-full w-full"
          />
        ) : (
          <View className="flex-1 items-center justify-center bg-stone-900">
            <Text className="text-6xl text-accent">♫</Text>
            <Text className="text-[9px] font-extrabold tracking-[2px] text-stone-300">
              BELLAVO AUDIO
            </Text>
          </View>
        )}
        <View className="absolute left-3 top-3 rounded-xl border border-orange-900 bg-black/80 px-2.5 py-1.5">
          <Text className="text-[9px] font-extrabold tracking-widest text-orange-300">
            DESTAQUE
          </Text>
        </View>
      </View>

      <View className="p-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="mb-1 text-[9px] font-extrabold tracking-widest text-orange-300">
              BELLAVO AUDIO
            </Text>
            <Text className="text-lg font-bold text-white">Fone Bellavo Pro</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
            }
            onPress={() => setIsFavorite((favorite) => !favorite)}
            className="h-9 w-9 items-center justify-center rounded-full border border-stroke"
          >
            <Text className={`text-xl ${isFavorite ? 'text-accent' : 'text-stone-200'}`}>
              {isFavorite ? '♥' : '♡'}
            </Text>
          </Pressable>
        </View>

        <View className="mt-2 flex-row items-center">
          <Text className="mr-1 text-sm text-accent">★</Text>
          <Text className="text-xs font-bold text-white">4,8</Text>
          <Text className="ml-1 text-[11px] text-muted">(582 avaliações)</Text>
          <View className="mx-2 h-1 w-1 rounded-full bg-stone-500" />
          <Text className="text-[10px] text-stone-300">Mais vendido</Text>
        </View>

        <View className="mt-4 gap-2">
          <Feature icon="♫" text="Som Hi-Fi com graves profundos" />
          <Feature icon="ᛒ" text="Bluetooth 5.3" />
          <Feature icon="▯" text="Até 60h de bateria" />
          <Feature icon="♩" text="Cancelamento de ruído" />
        </View>

        <View className="my-4 h-px bg-stroke" />

        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-[23px] font-extrabold tracking-tight text-white">
              R$ 749,00
            </Text>
            <Text className="mt-0.5 text-[10px] text-muted">
              ou 10x de R$ 74,90 sem juros
            </Text>
          </View>
          <View className="rounded-xl border border-green-900 bg-green-950 px-2 py-1.5">
            <Text className="text-[9px] font-bold text-green-200">Entrega rápida</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={onAdd}
          className="mt-4 h-12 flex-row items-center justify-center rounded-xl bg-accent active:opacity-80"
        >
          <Text className="mr-2 text-2xl text-white">＋</Text>
          <Text className="text-sm font-extrabold text-white">
            Adicionar à sacola
          </Text>
        </Pressable>
        <Text className="mt-2 text-center text-[9px] text-muted">
          Compra segura · pagamento protegido
        </Text>
      </View>
    </View>
  );
}

function Feature({ icon, text }: { icon: string; text: string }) {
  return (
    <View className="flex-row items-center">
      <Text className="mr-2 w-6 text-center text-base text-stone-200">{icon}</Text>
      <Text className="text-xs text-stone-300">{text}</Text>
    </View>
  );
}
