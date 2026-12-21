import { Image } from 'expo-image';
import { Link, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { CatalogSearch } from '../components/catalog-search';
import { Icon, type IconName } from '../components/icon';
import {
  FloatingCartBar,
  ValueBadgePill,
} from '../components/marketplace-widgets';
import {
  BreathingFloat,
  FadeInView,
  LiveDot,
  PopOnChange,
  ScalePressable,
  getDiscountPercent,
} from '../components/motion';
import { ProductCard } from '../components/product-card';
import {
  AmbientGlow,
  PhotoScrim,
  WarmBannerGradient,
} from '../components/surface-glow';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';
import type { Product } from '../types/marketplace';
import { formatCurrency } from '../types/marketplace';

type CategoryItem = {
  label: string;
  icon: IconName;
  tint: string;
};

const categoryItems: CategoryItem[] = [
  { label: 'Tudo', icon: 'compass', tint: '#E83A32' },
  { label: 'Eletrônicos', icon: 'zap', tint: '#2770B8' },
  { label: 'Bem-estar', icon: 'sparkles', tint: '#2F8A57' },
  { label: 'Acessórios', icon: 'bag', tint: '#7A43C5' },
  { label: 'Casa', icon: 'home', tint: '#FF6A00' },
];

const storeColors = ['#C83C32', '#2F8A57', '#2770B8', '#7A43C5', '#18345C', '#B72B52'];

type SellerSummary = {
  name: string;
  color: string;
  initials: string;
  productCount: number;
  averageRating: number;
  categories: string;
  coverImage?: string;
};

export default function CatalogScreen() {
  const { query } = useLocalSearchParams<{ query?: string | string[] }>();
  const searchTerm = Array.isArray(query) ? query[0] : query;
  const [selectedCategory, setSelectedCategory] = useState('Tudo');
  const [selectedSeller, setSelectedSeller] = useState<string | null>(null);
  const { session, products, cartItems, addToCart } = useMarketplace();
  const { theme } = useAppTheme();
  const dark = theme === 'dark';

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  const searchableProducts = useMemo(() => {
    if (session?.role !== 'merchant') return products;
    return products.filter(
      (product) => product.sellerName === session.businessName,
    );
  }, [products, session]);

  const matchingProducts = useMemo(
    () =>
      filterProducts(
        searchableProducts,
        searchTerm,
        selectedCategory,
        selectedSeller,
      ),
    [searchableProducts, searchTerm, selectedCategory, selectedSeller],
  );

  const isMerchant = session?.role === 'merchant';

  if (!isMerchant) {
    return (
      <AppShell roles={['customer']}>
        <View className="relative flex-1">
          <CustomerMarketplace
            allProducts={products}
            products={matchingProducts}
            addToCart={addToCart}
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedSeller={selectedSeller}
            onSellerChange={setSelectedSeller}
            hasFloatingCart={cartCount > 0}
            dark={dark}
          />
          <FloatingCartBar
            itemCount={cartCount}
            subtotal={cartSubtotal}
            dark={dark}
          />
        </View>
      </AppShell>
    );
  }

  return (
    <AppShell roles={['customer', 'merchant']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-7 pt-5"
        showsVerticalScrollIndicator={false}
      >
        <FadeInView delay={0} offsetY={10}>
          <Text
            className={`mb-2 text-[10px] font-bold tracking-[1.8px] ${
              dark ? 'text-orange-300' : 'text-[#E05800]'
            }`}
          >
            VITRINE DA SUA LOJA
          </Text>
          <View className="flex-row items-center justify-between">
            <Text
              className={`text-[26px] font-bold tracking-tight ${
                dark ? 'text-white' : 'text-[#242424]'
              }`}
            >
              Seus produtos
            </Text>
            <Link href="/products/new" asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Publicar novo produto"
                className="h-10 w-10 items-center justify-center rounded-full bg-accent active:scale-95"
                style={{
                  shadowColor: '#FF6A00',
                  shadowOpacity: 0.35,
                  shadowRadius: 8,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: 3,
                }}
              >
                <Icon name="plus" size={18} color="#fff" />
              </Pressable>
            </Link>
          </View>
          <Text
            className={`mb-4 mt-2 text-xs leading-[18px] ${
              dark ? 'text-muted' : 'text-[#666666]'
            }`}
          >
            Acompanhe e organize os produtos que você divulgou.
          </Text>
        </FadeInView>

        {matchingProducts.length > 0 ? (
          <View className="mt-2 gap-4">
            {matchingProducts.map((product, index) => (
              <FadeInView key={product.id} delay={60 + index * 60} offsetY={12}>
                <ProductCard product={product} showAddButton={false} />
              </FadeInView>
            ))}
          </View>
        ) : (
          <FadeInView delay={80} offsetY={14}>
            <View
              className={`relative mt-4 items-center overflow-hidden rounded-[22px] border px-6 py-10 ${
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
                opacity={dark ? 0.1 : 0.07}
                cy="32%"
                r="45%"
              />
              <BreathingFloat distance={4} duration={2600}>
                <View
                  className={`h-14 w-14 items-center justify-center rounded-full ${
                    dark ? 'bg-accent/15' : 'bg-orange-50'
                  }`}
                >
                  <Icon
                    name="box"
                    size={24}
                    color={dark ? '#FF9D4C' : '#E05800'}
                  />
                </View>
              </BreathingFloat>
              <Text
                className={`mt-4 text-center text-base font-bold ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                Sua vitrine está esperando
              </Text>
              <Text
                className={`mt-1.5 max-w-[250px] text-center text-xs leading-[18px] ${
                  dark ? 'text-muted' : 'text-[#666666]'
                }`}
              >
                Publique sua primeira novidade e encontre novos clientes.
              </Text>
              <Link href="/products/new" asChild>
                <Pressable
                  className="mt-5 rounded-xl bg-accent px-5 py-3 active:scale-[0.97]"
                  style={{
                    shadowColor: '#FF6A00',
                    shadowOpacity: 0.35,
                    shadowRadius: 8,
                    shadowOffset: { width: 0, height: 3 },
                    elevation: 3,
                  }}
                >
                  <Text className="text-xs font-bold text-white">
                    Publicar um produto
                  </Text>
                </Pressable>
              </Link>
            </View>
          </FadeInView>
        )}
      </ScrollView>
    </AppShell>
  );
}

function CustomerMarketplace({
  allProducts,
  products,
  addToCart,
  searchTerm,
  selectedCategory,
  onCategoryChange,
  selectedSeller,
  onSellerChange,
  hasFloatingCart,
  dark,
}: {
  allProducts: Product[];
  products: Product[];
  addToCart: (productId: string) => void;
  searchTerm?: string;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedSeller: string | null;
  onSellerChange: (seller: string | null) => void;
  hasFloatingCart: boolean;
  dark: boolean;
}) {
  const sellers = useMemo<SellerSummary[]>(() => {
    const grouped = new Map<string, Product[]>();
    allProducts.forEach((product) => {
      const list = grouped.get(product.sellerName) ?? [];
      list.push(product);
      grouped.set(product.sellerName, list);
    });

    return Array.from(grouped.entries()).map(([name, items], index) => {
      const rated = items.filter((item) => item.rating > 0);
      const averageRating =
        rated.length > 0
          ? rated.reduce((sum, item) => sum + item.rating, 0) / rated.length
          : 0;
      const parts = name.split(/\s+/).filter(Boolean);
      const initials =
        parts.length >= 2
          ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
          : name.slice(0, 2).toUpperCase();
      return {
        name,
        color: storeColors[index % storeColors.length],
        initials,
        productCount: items.length,
        averageRating,
        categories: Array.from(new Set(items.map((item) => item.category))).join(' · '),
        coverImage: items.find((item) => item.imageUrl)?.imageUrl,
      };
    });
  }, [allProducts]);

  const displayProducts = products.length > 0 ? products : allProducts;
  const featured =
    allProducts.find((product) => product.isFeatured) ?? allProducts[0];
  const offers = displayProducts.filter((product) => product.id !== featured?.id);
  const featuredDiscount = featured
    ? getDiscountPercent(featured.price, featured.previousPrice)
    : null;
  const isFiltered =
    selectedCategory !== 'Tudo' ||
    Boolean(selectedSeller) ||
    Boolean(searchTerm?.trim());

  return (
    <ScrollView
      className={`flex-1 ${dark ? 'bg-ink' : 'bg-[#F7F7F5]'}`}
      contentContainerClassName={hasFloatingCart ? 'pb-24' : 'pb-8'}
      showsVerticalScrollIndicator={false}
    >
      {/* iFood / Uber Eats style location & delivery bar */}
      <View className="px-5 pb-2 pt-3.5">
        <View className="mb-3 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <View
              className={`mr-2 h-8 w-8 items-center justify-center rounded-full ${
                dark ? 'bg-accent/15' : 'bg-[#FEECE9]'
              }`}
            >
              <Icon name="map-pin" size={15} color="#F05A37" />
            </View>
            <View>
              <Text
                className={`text-[9px] font-semibold tracking-wider ${
                  dark ? 'text-muted' : 'text-[#7A7A7A]'
                }`}
              >
                ENTREGAR EM
              </Text>
              <View className="flex-row items-center">
                <Text
                  className={`text-[13px] font-black ${
                    dark ? 'text-white' : 'text-[#242424]'
                  }`}
                >
                  Meu bairro
                </Text>
                <Icon name="chevron-down" size={14} color="#F05A37" />
              </View>
            </View>
          </View>

          <View
            className={`flex-row items-center gap-1.5 rounded-full border px-3 py-1.5 ${
              dark
                ? 'border-emerald-500/25 bg-emerald-500/[0.08]'
                : 'border-emerald-200 bg-emerald-50'
            }`}
          >
            <LiveDot color="#10B981" size={6} />
            <Text
              className={`text-[10px] font-bold ${
                dark ? 'text-emerald-300' : 'text-emerald-700'
              }`}
            >
              Entrega local
            </Text>
          </View>
        </View>
        <CatalogSearch light={!dark} horizontalMargin={false} />
      </View>

      {/* iFood-style visual category shortcut tiles */}
      <ScrollView
        horizontal
        className="mt-1"
        contentContainerClassName="gap-3 px-5 pb-1"
        showsHorizontalScrollIndicator={false}
      >
        {categoryItems.map((category) => {
          const selected = category.label === selectedCategory;
          return (
            <ScalePressable
              key={category.label}
              scaleTo={0.92}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onCategoryChange(category.label)}
              className="w-[68px] items-center"
            >
              <View
                className="h-[56px] w-[62px] items-center justify-center rounded-[18px] border"
                style={{
                  backgroundColor: selected
                    ? category.tint
                    : dark
                      ? '#151515'
                      : '#FFFFFF',
                  borderColor: selected
                    ? category.tint
                    : dark
                      ? 'rgba(255,255,255,0.08)'
                      : '#E8E5E0',
                  shadowColor: selected ? category.tint : '#000',
                  shadowOpacity: selected ? 0.35 : dark ? 0 : 0.04,
                  shadowRadius: selected ? 10 : 6,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: selected ? 4 : 1,
                }}
              >
                <Icon
                  name={category.icon}
                  size={21}
                  color={selected ? '#FFFFFF' : category.tint}
                  strokeWidth={selected ? 2.1 : 1.85}
                />
              </View>
              <Text
                numberOfLines={1}
                className={`mt-1.5 text-[10px] ${
                  selected
                    ? dark
                      ? 'font-black text-white'
                      : 'font-black text-[#242424]'
                    : dark
                      ? 'font-semibold text-stone-300'
                      : 'font-semibold text-[#555555]'
                }`}
              >
                {category.label}
              </Text>
            </ScalePressable>
          );
        })}
      </ScrollView>

      {/* Editorial Banner Carousel (iFood / Uber Eats peekable cards) */}
      <FadeInView delay={40} offsetY={14}>
        <ScrollView
          horizontal
          className="mt-4"
          contentContainerClassName="gap-3 px-5 pb-1"
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
        >
          <ScalePressable
            scaleTo={0.98}
            accessibilityRole="button"
            accessibilityLabel={`Adicionar ${featured?.name ?? 'produto em destaque'} à sacola`}
            onPress={() => {
              if (featured) addToCart(featured.id);
            }}
            className="h-[196px] w-[320px] overflow-hidden rounded-[22px] bg-[#B51F32]"
            style={{
              shadowColor: '#B51F32',
              shadowOpacity: dark ? 0.28 : 0.18,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 5 },
              elevation: 5,
            }}
          >
            {featured?.imageUrl ? (
              <Image
                source={{ uri: featured.imageUrl }}
                contentFit="cover"
                cachePolicy="memory-disk"
                transition={350}
                style={{ width: '100%', height: '100%' }}
              />
            ) : null}
            <PhotoScrim
              topOpacity={0.08}
              midOpacity={0.28}
              bottomOpacity={0.84}
              tintColor="#1A080A"
            />
            <View className="absolute inset-0 justify-end p-5">
              <View className="flex-row items-center gap-2 self-start">
                <View className="rounded-full bg-white/95 px-3 py-1">
                  <Text className="text-[9px] font-black tracking-[1.2px] text-[#C72D31]">
                    DESTAQUE DA SEMANA
                  </Text>
                </View>
                {featuredDiscount ? (
                  <View className="rounded-full bg-[#E83A32] px-2.5 py-1">
                    <Text className="text-[9px] font-black text-white">
                      -{featuredDiscount}%
                    </Text>
                  </View>
                ) : null}
              </View>
              <Text className="mt-2.5 text-[22px] font-black leading-[26px] text-white">
                {featured?.name ?? 'Produtos perto de você'}
              </Text>
              <View className="mt-1.5 flex-row items-center justify-between">
                <Text className="text-xs font-bold text-white/90">
                  {featured
                    ? `${formatCurrency(featured.price)} · ${featured.sellerName}`
                    : 'Favoritos da região'}
                </Text>
                <View className="flex-row items-center gap-1 rounded-full bg-white/20 px-2.5 py-1">
                  <Icon name="plus" size={11} color="#FFFFFF" strokeWidth={2.5} />
                  <Text className="text-[10px] font-bold text-white">
                    Sacola
                  </Text>
                </View>
              </View>
            </View>
          </ScalePressable>

          {/* Secondary editorial card: IA Bellavo */}
          <ScalePressable
            scaleTo={0.98}
            accessibilityRole="button"
            accessibilityLabel="Abrir assistente IA Bellavo"
            onPress={() => router.push('/assistant')}
            className="relative h-[196px] w-[256px] overflow-hidden rounded-[22px] p-5"
            style={{
              shadowColor: '#FF6A00',
              shadowOpacity: 0.3,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 5 },
              elevation: 4,
            }}
          >
            <WarmBannerGradient startColor="#FF7A1A" endColor="#C83C32" />
            <AmbientGlow
              color="#FFFFFF"
              opacity={0.18}
              cx="85%"
              cy="18%"
              r="55%"
            />
            <View className="flex-1 justify-between">
              <View className="h-10 w-10 items-center justify-center rounded-2xl bg-white/20">
                <Icon name="sparkles" size={19} color="#FFFFFF" />
              </View>
              <View>
                <Text className="text-[9px] font-black tracking-[1.4px] text-orange-100">
                  BUSCA INTELIGENTE
                </Text>
                <Text className="mt-1 text-[19px] font-black leading-[23px] text-white">
                  Peça para a IA Bellavo
                </Text>
                <Text className="mt-1 text-[11px] leading-[15px] text-white/90">
                  Encontre produtos por nome, categoria ou loja em segundos.
                </Text>
              </View>
            </View>
          </ScalePressable>
        </ScrollView>
      </FadeInView>

      {/* Honest value proposition chips */}
      <ScrollView
        horizontal
        className="mt-4"
        contentContainerClassName="gap-2.5 px-5 pb-1"
        showsHorizontalScrollIndicator={false}
      >
        <ValueBadgePill
          icon="store"
          title="Comércio local"
          subtitle={`${sellers.length} lojas no catálogo`}
          tint="#E83A32"
          dark={dark}
        />
        <ValueBadgePill
          icon="truck"
          title="Entrega local"
          subtitle="Feita na sua região"
          tint="#10B981"
          dark={dark}
        />
        <ValueBadgePill
          icon="sparkles"
          title="IA Bellavo"
          subtitle="Busque em segundos"
          tint="#FF6A00"
          dark={dark}
          onPress={() => router.push('/assistant')}
        />
      </ScrollView>

      {/* Rich Uber Eats / iFood Store Spotlight Cards */}
      <FadeInView delay={100} offsetY={14} className="mt-6">
        <View className="mb-3 flex-row items-end justify-between px-5">
          <View>
            <Text
              className={`text-[20px] font-black ${
                dark ? 'text-white' : 'text-[#242424]'
              }`}
            >
              Lojas perto de você
            </Text>
            <Text
              className={`mt-1 text-[11px] ${
                dark ? 'text-muted' : 'text-[#7A7A7A]'
              }`}
            >
              {selectedSeller
                ? `Filtrando por ${selectedSeller}`
                : 'Toque para ver a vitrine de cada loja'}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              onSellerChange(null);
              onCategoryChange('Tudo');
            }}
          >
            <Text className="text-[11px] font-bold text-[#E83A32]">
              {selectedSeller ? 'Limpar filtro' : 'Ver todas →'}
            </Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          contentContainerClassName="gap-3 px-5 pb-2"
          showsHorizontalScrollIndicator={false}
        >
          {sellers.map((seller) => {
            const active = selectedSeller === seller.name;
            return (
              <ScalePressable
                key={seller.name}
                scaleTo={0.95}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`Filtrar loja ${seller.name}`}
                onPress={() => onSellerChange(active ? null : seller.name)}
                className={`w-[188px] overflow-hidden rounded-[20px] border ${
                  active
                    ? 'border-[#E83A32]'
                    : dark
                      ? 'border-white/[0.08] bg-card'
                      : 'border-[#E9E6DF] bg-white'
                }`}
                style={{
                  backgroundColor: dark ? '#151515' : '#FFFFFF',
                  shadowColor: active ? '#E83A32' : '#000',
                  shadowOpacity: active ? 0.28 : dark ? 0 : 0.06,
                  shadowRadius: 10,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: active ? 4 : 2,
                }}
              >
                <View
                  className="h-[76px] overflow-hidden"
                  style={{ backgroundColor: seller.color }}
                >
                  {seller.coverImage ? (
                    <Image
                      source={{ uri: seller.coverImage }}
                      contentFit="cover"
                      cachePolicy="memory-disk"
                      transition={250}
                      style={{ width: '100%', height: '100%' }}
                    />
                  ) : null}
                  <PhotoScrim
                    topOpacity={0.18}
                    midOpacity={0.28}
                    bottomOpacity={0.62}
                  />
                  <View className="absolute right-2.5 top-2.5 flex-row items-center gap-1 rounded-full bg-black/55 px-2 py-0.5">
                    <LiveDot color="#34D399" size={5} active={active} />
                    <Text className="text-[8px] font-bold text-white">
                      LOCAL
                    </Text>
                  </View>
                </View>

                <View className="px-3 pb-3 pt-0">
                  <View className="-mt-5 mb-1.5 flex-row items-end justify-between">
                    <View
                      className="h-10 w-10 items-center justify-center rounded-xl border-2"
                      style={{
                        backgroundColor: seller.color,
                        borderColor: dark ? '#151515' : '#FFFFFF',
                      }}
                    >
                      <Text className="text-[11px] font-black text-white">
                        {seller.initials}
                      </Text>
                    </View>
                    {seller.averageRating > 0 ? (
                      <View className="flex-row items-center rounded-full bg-amber-400/15 px-2 py-0.5">
                        <Icon
                          name="star"
                          size={10}
                          color="#F6AA52"
                          fill="#F6AA52"
                        />
                        <Text
                          className={`ml-1 text-[10px] font-bold ${
                            dark ? 'text-amber-200' : 'text-amber-700'
                          }`}
                        >
                          {seller.averageRating.toFixed(1).replace('.', ',')}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                  <Text
                    numberOfLines={1}
                    className={`text-[13px] font-black ${
                      dark ? 'text-white' : 'text-[#242424]'
                    }`}
                  >
                    {seller.name}
                  </Text>
                  <Text
                    numberOfLines={1}
                    className={`mt-0.5 text-[10px] ${
                      dark ? 'text-muted' : 'text-[#777777]'
                    }`}
                  >
                    {seller.categories} · {seller.productCount}{' '}
                    {seller.productCount === 1 ? 'item' : 'itens'}
                  </Text>
                </View>
              </ScalePressable>
            );
          })}
        </ScrollView>
      </FadeInView>

      {/* Offers carousel */}
      <FadeInView delay={150} offsetY={14} className="mt-5">
        <View className="mb-3 flex-row items-end justify-between px-5">
          <View>
            <Text
              className={`text-[20px] font-black ${
                dark ? 'text-white' : 'text-[#242424]'
              }`}
            >
              {searchTerm
                ? `Resultados para "${searchTerm}"`
                : selectedSeller
                  ? selectedSeller
                  : 'Ofertas para você'}
            </Text>
            <Text
              className={`mt-1 text-[11px] ${
                dark ? 'text-muted' : 'text-[#7A7A7A]'
              }`}
            >
              {products.length === 0 && isFiltered
                ? 'Sem correspondência exata — mostrando o catálogo'
                : 'Selecionadas pelos vendedores locais'}
            </Text>
          </View>
          {isFiltered ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                onCategoryChange('Tudo');
                onSellerChange(null);
              }}
            >
              <Text className="text-[11px] font-bold text-[#E83A32]">
                Limpar →
              </Text>
            </Pressable>
          ) : null}
        </View>

        <ScrollView
          horizontal
          contentContainerClassName="gap-3 px-5 pb-2"
          showsHorizontalScrollIndicator={false}
        >
          {(offers.length > 0 ? offers : displayProducts).map((product, index) => (
            <OfferCard
              key={product.id}
              product={product}
              accent={storeColors[index % storeColors.length]}
              onAdd={addToCart}
              dark={dark}
            />
          ))}
        </ScrollView>
      </FadeInView>

      {/* Full vertical catalog list */}
      {displayProducts.length > 0 ? (
        <FadeInView delay={190} offsetY={14} className="mt-6 px-5">
          <View className="mb-3 flex-row items-center justify-between">
            <Text
              className={`text-[20px] font-black ${
                dark ? 'text-white' : 'text-[#242424]'
              }`}
            >
              Mais perto de você
            </Text>
            <Text
              className={`text-[10px] font-semibold ${
                dark ? 'text-muted' : 'text-[#7A7A7A]'
              }`}
            >
              {displayProducts.length}{' '}
              {displayProducts.length === 1 ? 'produto' : 'produtos'}
            </Text>
          </View>
          {displayProducts.map((product) => (
            <CatalogRowCard
              key={product.id}
              product={product}
              onAdd={addToCart}
              dark={dark}
            />
          ))}
        </FadeInView>
      ) : null}
    </ScrollView>
  );
}

function OfferCard({
  product,
  accent,
  onAdd,
  dark,
}: {
  product: Product;
  accent: string;
  onAdd: (productId: string) => void;
  dark: boolean;
}) {
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const discount = getDiscountPercent(product.price, product.previousPrice);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function handleQuickAdd() {
    onAdd(product.id);
    setJustAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1100);
  }

  return (
    <View
      className={`relative h-[236px] w-[162px] overflow-hidden rounded-[18px] border ${
        dark ? 'border-white/[0.06] bg-card' : 'border-[#ECEAE6] bg-white'
      }`}
      style={
        dark
          ? undefined
          : {
              shadowColor: '#000',
              shadowOpacity: 0.05,
              shadowRadius: 8,
              shadowOffset: { width: 0, height: 3 },
              elevation: 2,
            }
      }
    >
      <View className={`h-[144px] ${dark ? 'bg-raised' : 'bg-[#ECEAE6]'}`}>
        {product.imageUrl ? (
          <Image
            source={{ uri: product.imageUrl }}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={250}
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <View
            className="flex-1 items-center justify-center"
            style={{ backgroundColor: accent }}
          >
            <Icon name="store" size={34} color="#fff" />
          </View>
        )}
        <PhotoScrim topOpacity={0.1} midOpacity={0} bottomOpacity={0.28} />
        <View
          className="absolute left-2.5 top-2.5 rounded-full px-2.5 py-1"
          style={{ backgroundColor: discount ? '#E83A32' : accent }}
        >
          <Text className="text-[9px] font-black text-white">
            {discount ? `-${discount}%` : product.category.toUpperCase()}
          </Text>
        </View>
      </View>
      <View className="flex-1 justify-between p-3">
        <View>
          <Text
            numberOfLines={1}
            className={`text-[9px] font-semibold ${
              dark ? 'text-muted' : 'text-[#888888]'
            }`}
          >
            {product.sellerName}
          </Text>
          <Text
            numberOfLines={1}
            className={`mt-0.5 text-[12px] font-black ${
              dark ? 'text-white' : 'text-[#252525]'
            }`}
          >
            {product.name}
          </Text>
        </View>
        <View className="flex-row items-end justify-between">
          <View>
            {product.previousPrice ? (
              <Text className="text-[9px] text-muted line-through">
                {formatCurrency(product.previousPrice)}
              </Text>
            ) : null}
            <Text
              className={`text-[13px] font-black ${
                dark ? 'text-stone-100' : 'text-[#252525]'
              }`}
            >
              {formatCurrency(product.price)}
            </Text>
          </View>
          <ScalePressable
            scaleTo={0.82}
            accessibilityRole="button"
            accessibilityLabel={`Adicionar ${product.name} à sacola`}
            onPress={handleQuickAdd}
            className={`h-8 w-8 items-center justify-center rounded-full border ${
              justAdded
                ? 'border-emerald-500 bg-emerald-500'
                : 'border-[#E83A32] bg-transparent'
            }`}
          >
            <PopOnChange value={justAdded ? 'added' : 'idle'}>
              <Icon
                name={justAdded ? 'check' : 'plus'}
                size={15}
                color={justAdded ? '#FFFFFF' : '#E83A32'}
                strokeWidth={2.3}
              />
            </PopOnChange>
          </ScalePressable>
        </View>
      </View>
    </View>
  );
}

function CatalogRowCard({
  product,
  onAdd,
  dark,
}: {
  product: Product;
  onAdd: (productId: string) => void;
  dark: boolean;
}) {
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const discount = getDiscountPercent(product.price, product.previousPrice);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function handleQuickAdd() {
    onAdd(product.id);
    setJustAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1100);
  }

  return (
    <View
      className={`mb-3 flex-row overflow-hidden rounded-[18px] border ${
        dark ? 'border-white/[0.08] bg-card' : 'border-[#ECEAE6] bg-white'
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
        className={`relative h-[126px] w-[118px] ${
          dark ? 'bg-raised' : 'bg-[#ECEAE6]'
        }`}
      >
        {product.imageUrl ? (
          <Image
            source={{ uri: product.imageUrl }}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={250}
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Icon name="package" size={28} color="#9A9A9A" />
          </View>
        )}
        {discount ? (
          <View className="absolute left-2 top-2 rounded-full bg-[#E83A32] px-2 py-0.5">
            <Text className="text-[9px] font-black text-white">
              -{discount}%
            </Text>
          </View>
        ) : null}
      </View>
      <View className="flex-1 justify-between p-3">
        <View>
          <View className="flex-row items-center justify-between">
            <Text
              numberOfLines={1}
              className={`flex-1 text-[10px] font-bold ${
                dark ? 'text-stone-300' : 'text-[#666666]'
              }`}
            >
              {product.sellerName} · {product.category}
            </Text>
            {product.rating > 0 ? (
              <View className="ml-2 flex-row items-center">
                <Icon name="star" size={11} color="#F6AA52" fill="#F6AA52" />
                <Text
                  className={`ml-0.5 text-[10px] font-bold ${
                    dark ? 'text-stone-200' : 'text-[#333333]'
                  }`}
                >
                  {product.rating.toFixed(1).replace('.', ',')}
                </Text>
              </View>
            ) : null}
          </View>
          <Text
            numberOfLines={1}
            className={`mt-1 text-[14px] font-black ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            {product.name}
          </Text>
          <Text
            numberOfLines={2}
            className={`mt-0.5 text-[11px] leading-[15px] ${
              dark ? 'text-muted' : 'text-[#666666]'
            }`}
          >
            {product.description}
          </Text>
        </View>
        <View className="mt-1 flex-row items-end justify-between">
          <View>
            {product.previousPrice ? (
              <Text className="text-[10px] text-muted line-through">
                {formatCurrency(product.previousPrice)}
              </Text>
            ) : null}
            <Text className="text-[15px] font-black text-[#E83A32]">
              {formatCurrency(product.price)}
            </Text>
          </View>
          <ScalePressable
            scaleTo={0.84}
            accessibilityRole="button"
            accessibilityLabel={`Adicionar ${product.name} à sacola`}
            onPress={handleQuickAdd}
            className={`h-9 w-9 items-center justify-center rounded-full ${
              justAdded ? 'bg-emerald-500' : 'bg-[#E83A32]'
            }`}
            style={{
              shadowColor: justAdded ? '#10B981' : '#E83A32',
              shadowOpacity: 0.3,
              shadowRadius: 6,
              shadowOffset: { width: 0, height: 2 },
              elevation: 3,
            }}
          >
            <PopOnChange value={justAdded ? 'added' : 'idle'}>
              <Icon
                name={justAdded ? 'check' : 'plus'}
                size={17}
                color="#fff"
                strokeWidth={2.4}
              />
            </PopOnChange>
          </ScalePressable>
        </View>
      </View>
    </View>
  );
}

function filterProducts(
  products: Product[],
  searchTerm: string | undefined,
  selectedCategory: string,
  selectedSeller: string | null,
) {
  const normalizedQuery = searchTerm?.trim().toLocaleLowerCase('pt-BR') ?? '';

  return products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'Tudo' || product.category === selectedCategory;
    const matchesSeller =
      !selectedSeller || product.sellerName === selectedSeller;
    const searchableText = [
      product.name,
      product.description,
      product.category,
      product.sellerName,
    ]
      .join(' ')
      .toLocaleLowerCase('pt-BR');

    return (
      matchesCategory &&
      matchesSeller &&
      searchableText.includes(normalizedQuery)
    );
  });
}
