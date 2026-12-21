import { useEffect, useRef, useState } from 'react';
import { Image } from 'expo-image';
import { Text, View } from 'react-native';
import { useAppTheme } from '../context/theme-context';
import type { Product } from '../types/marketplace';
import { formatCurrency } from '../types/marketplace';
import { Icon } from './icon';
import { PopOnChange, ScalePressable, getDiscountPercent } from './motion';
import { PhotoScrim } from './surface-glow';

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
  const [justAdded, setJustAdded] = useState(false);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { theme } = useAppTheme();
  const dark = theme === 'dark';
  const discount = getDiscountPercent(product.price, product.previousPrice);

  useEffect(
    () => () => {
      if (addedTimer.current) clearTimeout(addedTimer.current);
    },
    [],
  );

  function handleAdd() {
    if (!onAdd) return;
    onAdd(product.id);
    setJustAdded(true);
    if (addedTimer.current) clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <View
      className={`overflow-hidden rounded-[24px] border ${
        dark
          ? 'border-white/[0.08] bg-card'
          : 'border-[#E9E6DF] bg-white'
      }`}
      style={
        dark
          ? undefined
          : {
              shadowColor: '#000',
              shadowOpacity: 0.06,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 4 },
              elevation: 3,
            }
      }
    >
      <View className={`h-52 ${dark ? 'bg-raised' : 'bg-[#F0EEE9]'}`}>
        {product.imageUrl && !imageFailed ? (
          <>
            <Image
              source={{ uri: product.imageUrl }}
              onError={() => setImageFailed(true)}
              contentFit="cover"
              cachePolicy="memory-disk"
              transition={280}
              style={{ width: '100%', height: '100%' }}
            />
            <PhotoScrim topOpacity={0.14} midOpacity={0} bottomOpacity={0.42} />
          </>
        ) : (
          <View className="flex-1 items-center justify-center">
            <Icon name="package" size={40} color="#FF7A1A" />
            <Text
              className={`mt-2 text-[10px] font-semibold tracking-[2px] ${
                dark ? 'text-muted' : 'text-[#777777]'
              }`}
            >
              {product.sellerName.toUpperCase()}
            </Text>
          </View>
        )}

        <View className="absolute left-3 top-3 flex-row items-center gap-1.5">
          <View className="rounded-full border border-white/15 bg-black/65 px-3 py-1.5">
            <Text className="text-[9px] font-bold tracking-wider text-orange-200">
              {product.isFeatured
                ? 'ESCOLHA DA SEMANA'
                : product.category.toUpperCase()}
            </Text>
          </View>
          {discount ? (
            <View className="rounded-full bg-accent px-2.5 py-1.5">
              <Text className="text-[9px] font-black text-white">
                -{discount}%
              </Text>
            </View>
          ) : null}
        </View>

        <ScalePressable
          scaleTo={0.82}
          wrapperStyle={{ position: 'absolute', right: 12, top: 12 }}
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
          }
          accessibilityState={{ selected: isFavorite }}
          onPress={() => setIsFavorite((favorite) => !favorite)}
          className="h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60"
        >
          <PopOnChange value={isFavorite ? 'fav' : 'unfav'}>
            <Icon
              name="heart"
              size={18}
              color={isFavorite ? '#FF6A00' : '#F6F4F0'}
              fill={isFavorite ? '#FF6A00' : 'none'}
            />
          </PopOnChange>
        </ScalePressable>
      </View>

      <View className="p-4">
        <View className="mb-1 flex-row items-center">
          <Icon name="store" size={13} color={dark ? '#92908A' : '#777777'} />
          <Text
            className={`ml-1.5 text-[10px] font-medium ${
              dark ? 'text-muted' : 'text-[#777777]'
            }`}
          >
            {product.sellerName}
          </Text>
          {product.rating > 0 ? (
            <View className="ml-auto flex-row items-center">
              <Icon name="star" size={12} color="#F6AA52" fill="#F6AA52" />
              <Text
                className={`ml-1 text-[10px] font-semibold ${
                  dark ? 'text-stone-200' : 'text-[#333333]'
                }`}
              >
                {product.rating.toFixed(1).replace('.', ',')}
              </Text>
              <Text
                className={`ml-1 text-[9px] ${
                  dark ? 'text-muted' : 'text-[#777777]'
                }`}
              >
                ({product.reviewCount})
              </Text>
            </View>
          ) : null}
        </View>

        <Text
          className={`text-base font-bold tracking-tight ${
            dark ? 'text-white' : 'text-[#242424]'
          }`}
        >
          {product.name}
        </Text>
        <Text
          numberOfLines={2}
          className={`mt-1 text-xs leading-[18px] ${
            dark ? 'text-muted' : 'text-[#666666]'
          }`}
        >
          {product.description}
        </Text>

        <View className="mt-4 flex-row items-end justify-between">
          <View>
            {product.previousPrice ? (
              <Text
                className={`mb-0.5 text-[10px] line-through ${
                  dark ? 'text-muted' : 'text-[#8A8A8A]'
                }`}
              >
                {formatCurrency(product.previousPrice)}
              </Text>
            ) : null}
            <Text
              className={`text-lg font-extrabold tracking-tight ${
                dark ? 'text-white' : 'text-[#242424]'
              }`}
            >
              {formatCurrency(product.price)}
            </Text>
          </View>

          {showAddButton && onAdd ? (
            <ScalePressable
              scaleTo={0.92}
              accessibilityRole="button"
              accessibilityLabel={`Adicionar ${product.name} à sacola`}
              onPress={handleAdd}
              className={`h-11 flex-row items-center justify-center gap-2 rounded-full px-4 ${
                justAdded ? 'bg-emerald-600' : 'bg-accent'
              }`}
              style={{
                shadowColor: justAdded ? '#059669' : '#FF6A00',
                shadowOpacity: 0.35,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 3 },
                elevation: 4,
              }}
            >
              <PopOnChange value={justAdded ? 'added' : 'idle'}>
                <Icon
                  name={justAdded ? 'check' : 'plus'}
                  size={16}
                  color="#fff"
                  strokeWidth={2.4}
                />
              </PopOnChange>
              <Text className="text-xs font-bold text-white">
                {justAdded ? 'Adicionado' : 'Adicionar'}
              </Text>
            </ScalePressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}
