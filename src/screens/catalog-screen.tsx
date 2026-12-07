import { Link, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { CatalogSearch } from '../components/catalog-search';
import { Icon } from '../components/icon';
import { ProductCard } from '../components/product-card';
import { useMarketplace } from '../context/marketplace-context';
import type { Product } from '../types/marketplace';

const categories = ['Tudo', 'Eletrônicos', 'Bem-estar', 'Acessórios', 'Casa'];

export default function CatalogScreen() {
  const { query } = useLocalSearchParams<{ query?: string | string[] }>();
  const searchTerm = Array.isArray(query) ? query[0] : query;
  const [selectedCategory, setSelectedCategory] = useState('Tudo');
  const { session, products, addToCart } = useMarketplace();

  const searchableProducts = useMemo(() => {
    if (session?.role !== 'merchant') return products;
    return products.filter(
      (product) => product.sellerName === session.businessName,
    );
  }, [products, session]);

  const matchingProducts = filterProducts(
    searchableProducts,
    searchTerm,
    selectedCategory,
  );

  const isMerchant = session?.role === 'merchant';

  return (
    <AppShell roles={['customer', 'merchant']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-7 pt-5"
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-2 text-[10px] font-bold tracking-[1.8px] text-orange-300">
          {isMerchant ? 'VITRINE DA SUA LOJA' : 'COMÉRCIO DO SEU BAIRRO'}
        </Text>
        <View className="flex-row items-center justify-between">
          <Text className="text-[26px] font-bold tracking-tight text-white">
            {isMerchant ? 'Seus produtos' : 'Explore a Bellavo'}
          </Text>
          {isMerchant ? (
            <Link href="/products/new" asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Publicar novo produto"
                className="h-10 w-10 items-center justify-center rounded-full bg-accent"
              >
                <Icon name="plus" size={18} color="#fff" />
              </Pressable>
            </Link>
          ) : null}
        </View>
        <Text className="mb-4 mt-2 text-xs leading-[18px] text-muted">
          {isMerchant
            ? 'Acompanhe e organize os produtos que você divulgou.'
            : searchTerm
              ? `Resultados para "${searchTerm}"`
              : 'Pequenos negócios, novidades e boas descobertas.'}
        </Text>

        {!isMerchant ? <CatalogSearch /> : null}

        {!isMerchant ? (
          <ScrollView
            horizontal
            className="-mx-5 mt-5 flex-grow-0"
            contentContainerClassName="gap-2 px-5"
            showsHorizontalScrollIndicator={false}
          >
            {categories.map((category) => {
              const selected = category === selectedCategory;

              return (
                <Pressable
                  key={category}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setSelectedCategory(category)}
                  className={`rounded-full border px-4 py-2 ${
                    selected
                      ? 'border-accent bg-accent'
                      : 'border-white/[0.10] bg-white/[0.03]'
                  }`}
                >
                  <Text
                    className={`text-[10px] font-semibold ${
                      selected ? 'text-white' : 'text-stone-300'
                    }`}
                  >
                    {category}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        ) : null}

        {isMerchant ? (
          <View className="mt-4 flex-row items-center rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5">
            <Icon name="sparkles" size={15} color="#FFAC68" />
            <Text className="ml-2 flex-1 text-[10px] leading-4 text-stone-300">
              Seus produtos publicados estão visíveis apenas nesta prévia.
            </Text>
          </View>
        ) : null}

        {matchingProducts.length > 0 ? (
          <View className="mt-5 gap-4">
            {matchingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={isMerchant ? undefined : addToCart}
              />
            ))}
          </View>
        ) : (
          <View className="mt-6 items-center rounded-[22px] border border-white/[0.08] bg-card px-6 py-10">
            <View className="h-12 w-12 items-center justify-center rounded-full bg-white/[0.06]">
              <Icon name={isMerchant ? 'box' : 'search'} size={21} color="#B5AEA2" />
            </View>
            <Text className="mt-4 text-center text-base font-bold text-white">
              {isMerchant ? 'Sua vitrine está esperando' : 'Nenhum produto encontrado'}
            </Text>
            <Text className="mt-1.5 max-w-[250px] text-center text-xs leading-[18px] text-muted">
              {isMerchant
                ? 'Publique sua primeira novidade e encontre novos clientes.'
                : 'Tente outra categoria ou busque por um nome diferente.'}
            </Text>
            {isMerchant ? (
              <Link href="/products/new" asChild>
                <Pressable className="mt-5 rounded-xl bg-accent px-4 py-3">
                  <Text className="text-xs font-bold text-white">
                    Publicar um produto
                  </Text>
                </Pressable>
              </Link>
            ) : null}
          </View>
        )}

        <Text className="mt-5 text-center text-[9px] text-muted">
          {isMerchant
            ? 'Catálogo da loja · dados de demonstração'
            : 'Produtos, avaliações e preços ilustrativos'}
        </Text>
      </ScrollView>
    </AppShell>
  );
}

function filterProducts(
  products: Product[],
  searchTerm: string | undefined,
  selectedCategory: string,
) {
  const normalizedQuery = searchTerm?.trim().toLocaleLowerCase('pt-BR') ?? '';

  return products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'Tudo' || product.category === selectedCategory;
    const searchableText = [
      product.name,
      product.description,
      product.category,
      product.sellerName,
    ]
      .join(' ')
      .toLocaleLowerCase('pt-BR');

    return matchesCategory && searchableText.includes(normalizedQuery);
  });
}
