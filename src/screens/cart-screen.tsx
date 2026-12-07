import { Link } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { Icon } from '../components/icon';
import { useMarketplace } from '../context/marketplace-context';
import { formatCurrency } from '../types/marketplace';

export default function CartScreen() {
  const { cartItems, addToCart, removeFromCart } = useMarketplace();
  const [checkoutNotice, setCheckoutNotice] = useState(false);
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <AppShell roles={['customer']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-8 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-2 text-[10px] font-bold tracking-[1.8px] text-orange-300">
          SUA ESCOLHA, NO SEU TEMPO
        </Text>
        <Text className="text-[26px] font-bold tracking-tight text-white">
          Sua sacola
        </Text>
        <Text className="mt-1 text-xs text-muted">
          {itemCount > 0
            ? `${itemCount} ${itemCount === 1 ? 'item escolhido' : 'itens escolhidos'}`
            : 'Suas boas descobertas ficam guardadas aqui.'}
        </Text>

        {cartItems.length > 0 ? (
          <>
            <View className="mt-5 gap-3">
              {cartItems.map(({ product, quantity }) => (
                <View
                  key={product.id}
                  className="flex-row items-center rounded-[20px] border border-white/[0.08] bg-card p-3.5"
                >
                  <View className="h-[68px] w-[68px] items-center justify-center overflow-hidden rounded-xl bg-raised">
                    {product.imageUrl ? (
                      <Image
                        source={{ uri: product.imageUrl }}
                        resizeMode="cover"
                        className="h-full w-full"
                      />
                    ) : (
                      <Icon name="package" size={23} color="#FF9D4C" />
                    )}
                  </View>
                  <View className="ml-3 flex-1">
                    <Text className="text-sm font-bold text-white">
                      {product.name}
                    </Text>
                    <Text className="mt-1 text-[10px] text-muted">
                      {product.sellerName}
                    </Text>
                    <Text className="mt-2 text-sm font-bold text-orange-200">
                      {formatCurrency(product.price)}
                    </Text>
                  </View>
                  <View className="ml-2 items-center">
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Adicionar uma unidade de ${product.name}`}
                      onPress={() => addToCart(product.id)}
                      className="h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04]"
                    >
                      <Icon name="plus" size={14} color="#F6F4F0" />
                    </Pressable>
                    <Text className="my-1 text-xs font-semibold text-white">
                      {quantity}
                    </Text>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Remover uma unidade de ${product.name}`}
                      onPress={() => removeFromCart(product.id)}
                      className="h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04]"
                    >
                      <Icon name="close" size={14} color="#D3CFC5" />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>

            <View className="mt-5 rounded-[20px] border border-white/[0.08] bg-card p-4">
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-stone-300">Subtotal</Text>
                <Text className="text-base font-bold text-white">
                  {formatCurrency(subtotal)}
                </Text>
              </View>
              <View className="my-3 h-px bg-white/[0.07]" />
              <Text className="text-[10px] leading-4 text-muted">
                Entrega e pagamento serão calculados quando o checkout estiver
                conectado.
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={() => setCheckoutNotice(true)}
              className="mt-4 h-14 items-center justify-center rounded-2xl bg-accent"
            >
              <Text className="text-sm font-bold text-white">
                Continuar para a demonstração
              </Text>
            </Pressable>
            {checkoutNotice ? (
              <Text className="mt-2 text-center text-[10px] text-orange-200">
                O checkout em modo demonstração não realiza cobranças.
              </Text>
            ) : null}
            <Text className="mt-2 text-center text-[10px] text-muted">
              A finalização será ativada com a integração de pagamentos.
            </Text>
          </>
        ) : (
          <View className="mt-6 items-center rounded-[24px] border border-white/[0.08] bg-card px-6 py-10">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-orange-400/[0.10]">
              <Icon name="bag" size={25} color="#FF9D4C" />
            </View>
            <Text className="mt-4 text-lg font-bold text-white">
              Ainda sem descobertas
            </Text>
            <Text className="mb-5 mt-1.5 max-w-[250px] text-center text-xs leading-[18px] text-muted">
              Explore os produtos locais e guarde aqui o que chamou a sua
              atenção.
            </Text>
            <Link href="/catalog" asChild>
              <Pressable className="rounded-xl bg-accent px-5 py-3">
                <Text className="text-xs font-bold text-white">
                  Explorar produtos
                </Text>
              </Pressable>
            </Link>
          </View>
        )}
      </ScrollView>
    </AppShell>
  );
}
