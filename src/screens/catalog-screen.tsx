import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { ProductCard } from '../components/product-card';
import { useCart } from '../context/cart-context';

export default function CatalogScreen() {
  const { query } = useLocalSearchParams<{ query?: string | string[] }>();
  const searchTerm = Array.isArray(query) ? query[0] : query;
  const normalizedQuery = searchTerm?.trim().toLocaleLowerCase('pt-BR') ?? '';
  const matchesProduct =
    !normalizedQuery ||
    ['fone', 'ouvido', 'headphone', 'audio', 'bellavo'].some((term) =>
      term.includes(normalizedQuery) || normalizedQuery.includes(term),
    );
  const { addItem } = useCart();

  return (
    <AppShell>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pb-6 pt-5"
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-2 text-[10px] font-extrabold tracking-[1.8px] text-orange-300">
          LOJA BELLAVO
        </Text>
        <Text className="text-2xl font-bold text-white">Explore produtos</Text>
        <Text className="mb-5 mt-2 text-sm text-muted">
          {normalizedQuery
            ? `Resultados para "${searchTerm}"`
            : 'Escolhas selecionadas para você'}
        </Text>

        {matchesProduct ? (
          <ProductCard onAdd={addItem} />
        ) : (
          <View className="items-center rounded-2xl border border-stroke bg-panel px-6 py-10">
            <Text className="mb-2 text-lg font-bold text-white">
              Nenhum produto encontrado
            </Text>
            <Text className="text-center text-sm text-muted">
              Tente buscar por fone, áudio ou Bellavo.
            </Text>
          </View>
        )}
        <Text className="mt-5 text-center text-[10px] text-muted">
          Catálogo demonstrativo · produtos reais em breve
        </Text>
      </ScrollView>
    </AppShell>
  );
}
