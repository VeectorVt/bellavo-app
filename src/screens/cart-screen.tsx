import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { ProductCard } from '../components/product-card';
import { useCart } from '../context/cart-context';

const productPrice = 749;

export default function CartScreen() {
  const { itemCount, addItem } = useCart();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  return (
    <AppShell>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pb-6 pt-5"
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-2 text-[10px] font-extrabold tracking-[1.8px] text-orange-300">
          SUA COMPRA
        </Text>
        <Text className="text-2xl font-bold text-white">Sacola</Text>

        {itemCount > 0 ? (
          <>
            <Text className="mb-2 mt-2 text-sm text-muted">
              {itemCount} {itemCount === 1 ? 'item' : 'itens'} na sua sacola
            </Text>
            <ProductCard onAdd={addItem} />
            <View className="mt-4 rounded-2xl border border-stroke bg-panel p-4">
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Subtotal</Text>
                <Text className="text-sm font-bold text-white">
                  R$ {(productPrice * itemCount).toFixed(2).replace('.', ',')}
                </Text>
              </View>
              <Text className="mt-2 text-xs text-muted">
                Frete calculado na próxima etapa.
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setCheckoutNotice(true)}
              className="mt-4 h-12 items-center justify-center rounded-xl bg-accent"
            >
              <Text className="font-extrabold text-white">Continuar compra</Text>
            </Pressable>
            {checkoutNotice ? (
              <Text className="mt-2 text-center text-[10px] text-muted">
                Finalização disponível quando o pagamento estiver integrado.
              </Text>
            ) : null}
          </>
        ) : (
          <View className="mt-6 items-center rounded-2xl border border-stroke bg-panel px-6 py-10">
            <Text className="mb-2 text-3xl text-accent">▢</Text>
            <Text className="text-lg font-bold text-white">
              Sua sacola está vazia
            </Text>
            <Text className="mb-5 mt-2 text-center text-sm text-muted">
              Explore o catálogo e encontre algo que combina com você.
            </Text>
            <Link href="/catalog" asChild>
              <Pressable className="rounded-xl bg-accent px-5 py-3">
                <Text className="font-bold text-white">Explorar produtos</Text>
              </Pressable>
            </Link>
          </View>
        )}
      </ScrollView>
    </AppShell>
  );
}
