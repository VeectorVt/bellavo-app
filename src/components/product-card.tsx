import { useState } from 'react';
import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import type { Product } from '../types/marketplace';
import { formatCurrency } from '../types/marketplace';
import { Icon } from './icon';

type ProductCardProps = {
  product: Product;
  onAdd?: (productId: string) => void;
  showAddButton?: boolean;
};

export function ProductCard({
  product,
  onAdd,
  showAddButton = true,
}: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <View className="overflow-hidden rounded-[24px] border border-white/[0.08] bg-card">
      <View className="h-52 bg-raised">
        {product.imageUrl && !imageFailed ? (
          <Image
            source={{ uri: product.imageUrl }}
            onError={() => setImageFailed(true)}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={250}
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Icon name="package" size={40} color="#FF7A1A" />
            <Text className="mt-2 text-[10px] font-semibold tracking-[2px] text-muted">
              {product.sellerName.toUpperCase()}
            </Text>
          </View>
        )}

        <View className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/70 px-3 py-1.5">
          <Text className="text-[9px] font-bold tracking-wider text-orange-200">
            {product.isFeatured ? 'ESCOLHA DA SEMANA' : product.category.toUpperCase()}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
          }
          accessibilityState={{ selected: isFavorite }}
          onPress={() => setIsFavorite((favorite) => !favorite)}
          className="absolute right-3 top-3 h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/70"
        >
          <Icon
            name="heart"
            size={18}
            color={isFavorite ? '#FF7A1A' : '#F6F4F0'}
          />
        </Pressable>
      </View>

      <View className="p-4">
        <View className="mb-1 flex-row items-center">
          <Icon name="store" size={13} color="#92908A" />
          <Text className="ml-1.5 text-[10px] font-medium text-muted">
            {product.sellerName}
          </Text>
          {product.rating > 0 ? (
            <View className="ml-auto flex-row items-center">
              <Icon name="star" size={12} color="#F6AA52" />
              <Text className="ml-1 text-[10px] font-semibold text-stone-200">
                {product.rating.toFixed(1).replace('.', ',')}
              </Text>
              <Text className="ml-1 text-[9px] text-muted">
                ({product.reviewCount})
              </Text>
            </View>
          ) : null}
        </View>

        <Text className="text-base font-bold tracking-tight text-white">
          {product.name}
        </Text>
        <Text numberOfLines={2} className="mt-1 text-xs leading-[18px] text-muted">
          {product.description}
        </Text>

        <View className="mt-4 flex-row items-end justify-between">
          <View>
            {product.previousPrice ? (
              <Text className="mb-0.5 text-[10px] text-muted line-through">
                {formatCurrency(product.previousPrice)}
              </Text>
            ) : null}
            <Text className="text-lg font-extrabold tracking-tight text-white">
              {formatCurrency(product.price)}
            </Text>
          </View>

          {showAddButton && onAdd ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Adicionar ${product.name} à sacola`}
              onPress={() => onAdd(product.id)}
              className="h-11 flex-row items-center justify-center gap-2 rounded-full bg-accent px-4 active:opacity-80"
            >
              <Icon name="plus" size={16} color="#fff" />
              <Text className="text-xs font-bold text-white">Adicionar</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}
