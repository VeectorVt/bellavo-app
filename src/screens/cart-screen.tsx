import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { Icon } from '../components/icon';
import {
  BreathingFloat,
  FadeInView,
  LiveDot,
  PopOnChange,
  ScalePressable,
} from '../components/motion';
import { AmbientGlow } from '../components/surface-glow';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';
import { formatCurrency } from '../types/marketplace';

export default function CartScreen() {
  const { cartItems, products, addToCart, removeFromCart, clearCart } =
    useMarketplace();
  const { theme } = useAppTheme();
  const dark = theme === 'dark';
  const [checkoutNotice, setCheckoutNotice] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const sellerNames = useMemo(
    () => Array.from(new Set(cartItems.map((item) => item.product.sellerName))),
    [cartItems],
  );
  const suggestions = useMemo(() => {
    const inCart = new Set(cartItems.map((item) => item.product.id));
    return products.filter((product) => !inCart.has(product.id)).slice(0, 4);
  }, [cartItems, products]);

  return (
    <AppShell roles={['customer']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-8 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <FadeInView delay={0} offsetY={10}>
          <Text
            className={`mb-2 text-[10px] font-bold tracking-[1.8px] ${
              dark ? 'text-orange-300' : 'text-[#E05800]'
            }`}
          >
            SUA ESCOLHA, NO SEU TEMPO
          </Text>
          <Text
            className={`text-[26px] font-bold tracking-tight ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            Sua sacola
          </Text>
          <Text
            className={`mt-1 text-xs ${
              dark ? 'text-muted' : 'text-[#666666]'
            }`}
          >
            {itemCount > 0
              ? `${itemCount} ${itemCount === 1 ? 'item escolhido' : 'itens escolhidos'} em ${sellerNames.length} ${sellerNames.length === 1 ? 'loja' : 'lojas'}`
              : 'Suas boas descobertas ficam guardadas aqui.'}
          </Text>
        </FadeInView>

        {orderPlaced ? (
          <FadeInView duration={260} offsetY={8}>
            <View
              accessibilityRole="alert"
              className={`mt-4 flex-row items-center rounded-xl border px-3.5 py-3 ${
                dark
                  ? 'border-emerald-400/20 bg-emerald-400/[0.08]'
                  : 'border-emerald-200 bg-emerald-50'
              }`}
            >
              <Icon name="check" size={16} color="#10B981" />
              <Text
                className={`ml-2 flex-1 text-[11px] font-semibold ${
                  dark ? 'text-emerald-100' : 'text-emerald-800'
                }`}
              >
                Pedido confirmado! As lojas foram notificadas.
              </Text>
            </View>
          </FadeInView>
        ) : null}

        {cartItems.length > 0 ? (
          <>
            {/* Uber Eats / iFood style delivery route card */}
            <FadeInView delay={45} offsetY={12}>
              <View
                className={`mt-4 rounded-[20px] border p-4 ${
                  dark
                    ? 'border-white/[0.08] bg-card'
                    : 'border-[#E9E6DF] bg-white'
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
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-2">
                    <LiveDot color="#10B981" size={7} />
                    <Text
                      className={`text-xs font-bold ${
                        dark ? 'text-white' : 'text-[#242424]'
                      }`}
                    >
                      Entrega local
                    </Text>
                  </View>
                  <Text
                    className={`text-[10px] font-semibold ${
                      dark ? 'text-muted' : 'text-[#777777]'
                    }`}
                  >
                    Checkout em breve
                  </Text>
                </View>

                <View className="mt-3 flex-row items-center">
                  <View className="items-center mr-3">
                    <View className="h-2.5 w-2.5 rounded-full bg-accent" />
                    <View
                      className={`my-0.5 h-5 w-[1.5px] ${
                        dark ? 'bg-white/15' : 'bg-[#D8D4CC]'
                      }`}
                    />
                    <View className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                  </View>
                  <View className="flex-1 gap-2.5">
                    <View>
                      <Text
                        className={`text-[9px] font-bold tracking-wider ${
                          dark ? 'text-muted' : 'text-[#888888]'
                        }`}
                      >
                        RETIRADA
                      </Text>
                      <Text
                        numberOfLines={1}
                        className={`text-xs font-semibold ${
                          dark ? 'text-stone-200' : 'text-[#333333]'
                        }`}
                      >
                        {sellerNames.join(' · ')}
                      </Text>
                    </View>
                    <View>
                      <Text
                        className={`text-[9px] font-bold tracking-wider ${
                          dark ? 'text-muted' : 'text-[#888888]'
                        }`}
                      >
                        DESTINO
                      </Text>
                      <Text
                        className={`text-xs font-semibold ${
                          dark ? 'text-stone-200' : 'text-[#333333]'
                        }`}
                      >
                        Meu bairro · definido no pagamento
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </FadeInView>

            {/* Bag items */}
            <View className="mt-4 gap-3">
              {cartItems.map(({ product, quantity }, index) => (
                <FadeInView key={product.id} delay={80 + index * 50} offsetY={12}>
                  <View
                    className={`flex-row items-center rounded-[20px] border p-3.5 ${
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
                    <View
                      className={`h-[72px] w-[72px] items-center justify-center overflow-hidden rounded-xl ${
                        dark ? 'bg-raised' : 'bg-[#F0EEE9]'
                      }`}
                    >
                      {product.imageUrl ? (
                        <Image
                          source={{ uri: product.imageUrl }}
                          contentFit="cover"
                          cachePolicy="memory-disk"
                          transition={200}
                          style={{ width: '100%', height: '100%' }}
                        />
                      ) : (
                        <Icon name="package" size={23} color="#FF9D4C" />
                      )}
                    </View>
                    <View className="ml-3 flex-1">
                      <Text
                        className={`text-[10px] font-semibold ${
                          dark ? 'text-muted' : 'text-[#777777]'
                        }`}
                      >
                        {product.sellerName}
                      </Text>
                      <Text
                        numberOfLines={2}
                        className={`mt-0.5 text-sm font-bold ${
                          dark ? 'text-white' : 'text-[#242424]'
                        }`}
                      >
                        {product.name}
                      </Text>
                      <View className="mt-2 flex-row items-center justify-between">
                        <Text
                          className={`text-sm font-extrabold ${
                            dark ? 'text-orange-200' : 'text-[#E05800]'
                          }`}
                        >
                          {formatCurrency(product.price * quantity)}
                        </Text>

                        {/* Horizontal iFood-style quantity stepper pill */}
                        <View
                          className={`flex-row items-center rounded-full border px-1 py-0.5 ${
                            dark
                              ? 'border-white/[0.12] bg-raised'
                              : 'border-[#E5E2DC] bg-[#FAF9F7]'
                          }`}
                        >
                          <ScalePressable
                            scaleTo={0.82}
                            accessibilityRole="button"
                            accessibilityLabel={`Remover uma unidade de ${product.name}`}
                            onPress={() => removeFromCart(product.id)}
                            className="h-7 w-7 items-center justify-center rounded-full"
                          >
                            <Icon
                              name="close"
                              size={13}
                              color={dark ? '#D3CFC5' : '#555555'}
                            />
                          </ScalePressable>
                          <PopOnChange value={quantity}>
                            <Text
                              className={`min-w-[22px] text-center text-xs font-black ${
                                dark ? 'text-white' : 'text-[#242424]'
                              }`}
                            >
                              {quantity}
                            </Text>
                          </PopOnChange>
                          <ScalePressable
                            scaleTo={0.82}
                            accessibilityRole="button"
                            accessibilityLabel={`Adicionar uma unidade de ${product.name}`}
                            onPress={() => addToCart(product.id)}
                            className="h-7 w-7 items-center justify-center rounded-full bg-accent/15"
                          >
                            <Icon name="plus" size={13} color="#FF6A00" />
                          </ScalePressable>
                        </View>
                      </View>
                    </View>
                  </View>
                </FadeInView>
              ))}
            </View>

            {/* iFood-style "Adicione também" cross-sell strip */}
            {suggestions.length > 0 ? (
              <FadeInView delay={130} offsetY={12} className="mt-6">
                <Text
                  className={`mb-2.5 text-sm font-black ${
                    dark ? 'text-white' : 'text-[#242424]'
                  }`}
                >
                  Peça também
                </Text>
                <ScrollView
                  horizontal
                  className="-mx-5"
                  contentContainerClassName="gap-2.5 px-5 pb-1"
                  showsHorizontalScrollIndicator={false}
                >
                  {suggestions.map((item) => (
                    <View
                      key={item.id}
                      className={`w-[144px] overflow-hidden rounded-2xl border p-2.5 ${
                        dark
                          ? 'border-white/[0.08] bg-card'
                          : 'border-[#E9E6DF] bg-white'
                      }`}
                    >
                      <View
                        className={`h-[78px] overflow-hidden rounded-xl ${
                          dark ? 'bg-raised' : 'bg-[#F0EEE9]'
                        }`}
                      >
                        {item.imageUrl ? (
                          <Image
                            source={{ uri: item.imageUrl }}
                            contentFit="cover"
                            cachePolicy="memory-disk"
                            style={{ width: '100%', height: '100%' }}
                          />
                        ) : (
                          <View className="flex-1 items-center justify-center">
                            <Icon name="package" size={20} color="#FF9D4C" />
                          </View>
                        )}
                      </View>
                      <Text
                        numberOfLines={1}
                        className={`mt-2 text-[11px] font-bold ${
                          dark ? 'text-white' : 'text-[#242424]'
                        }`}
                      >
                        {item.name}
                      </Text>
                      <View className="mt-1.5 flex-row items-center justify-between">
                        <Text
                          className={`text-[11px] font-black ${
                            dark ? 'text-orange-200' : 'text-[#E05800]'
                          }`}
                        >
                          {formatCurrency(item.price)}
                        </Text>
                        <ScalePressable
                          scaleTo={0.82}
                          accessibilityRole="button"
                          accessibilityLabel={`Adicionar ${item.name} à sacola`}
                          onPress={() => addToCart(item.id)}
                          className="h-6 w-6 items-center justify-center rounded-full bg-accent"
                        >
                          <Icon name="plus" size={13} color="#FFFFFF" strokeWidth={2.4} />
                        </ScalePressable>
                      </View>
                    </View>
                  ))}
                </ScrollView>
              </FadeInView>
            ) : null}

            {/* Summary card */}
            <FadeInView delay={160} offsetY={12}>
              <View
                className={`mt-5 rounded-[20px] border p-4 ${
                  dark
                    ? 'border-white/[0.08] bg-card'
                    : 'border-[#E9E6DF] bg-white'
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
                <View className="flex-row items-center justify-between">
                  <Text
                    className={`text-xs ${
                      dark ? 'text-stone-300' : 'text-[#555555]'
                    }`}
                  >
                    Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
                  </Text>
                  <PopOnChange value={subtotal}>
                    <Text
                      className={`text-sm font-bold ${
                        dark ? 'text-white' : 'text-[#242424]'
                      }`}
                    >
                      {formatCurrency(subtotal)}
                    </Text>
                  </PopOnChange>
                </View>
                <View className="mt-2 flex-row items-center justify-between">
                  <Text
                    className={`text-xs ${
                      dark ? 'text-stone-400' : 'text-[#777777]'
                    }`}
                  >
                    Taxa de entrega
                  </Text>
                  <Text
                    className={`text-xs font-bold ${
                      dark ? 'text-stone-200' : 'text-[#555555]'
                    }`}
                  >
                    R$ 9,90
                  </Text>
                </View>
                <View
                  className={`my-3 h-px ${
                    dark ? 'bg-white/[0.07]' : 'bg-[#EFEDE8]'
                  }`}
                />
                <View className="flex-row items-center justify-between">
                  <Text
                    className={`text-sm font-black ${
                      dark ? 'text-white' : 'text-[#242424]'
                    }`}
                  >
                    Total parcial
                  </Text>
                  <PopOnChange value={subtotal}>
                    <Text
                      className={`text-lg font-extrabold ${
                        dark ? 'text-white' : 'text-[#242424]'
                      }`}
                    >
                      {formatCurrency(subtotal + 9.9)}
                    </Text>
                  </PopOnChange>
                </View>
                <Text
                  className={`mt-2 text-[10px] leading-4 ${
                    dark ? 'text-muted' : 'text-[#777777]'
                  }`}
                >
                  Entrega estimada em 25-40 minutos para o seu bairro.
                </Text>
              </View>

              <ScalePressable
                scaleTo={0.97}
                accessibilityRole="button"
                onPress={() => {
                  setCheckoutNotice(false);
                  setCheckoutOpen((open) => !open);
                }}
                className="mt-4 h-14 flex-row items-center justify-center gap-2 rounded-2xl bg-accent"
                style={{
                  shadowColor: '#FF6A00',
                  shadowOpacity: 0.35,
                  shadowRadius: 12,
                  shadowOffset: { width: 0, height: 4 },
                  elevation: 4,
                }}
              >
                <Text className="text-sm font-bold text-white">
                  {checkoutOpen ? 'Fechar pagamento' : 'Ir para pagamento'} · {formatCurrency(subtotal + 9.9)}
                </Text>
                <Icon name="arrow-right" size={16} color="#fff" />
              </ScalePressable>

              {checkoutOpen ? (
                <FadeInView duration={260} offsetY={8} className="mt-3">
                  <View
                    className={`rounded-[20px] border p-4 ${
                      dark
                        ? 'border-white/[0.08] bg-card'
                        : 'border-[#E9E6DF] bg-white'
                    }`}
                  >
                    <Text
                      className={`text-sm font-bold ${
                        dark ? 'text-white' : 'text-[#242424]'
                      }`}
                    >
                      Finalize o pedido
                    </Text>
                    <View className="mt-3 flex-row items-center rounded-2xl border border-[#E7E3DB] px-3 py-3">
                      <View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-accent/10">
                        <Icon name="map-pin" size={17} color="#FF6A00" />
                      </View>
                      <View className="flex-1">
                        <Text className={`text-[10px] ${dark ? 'text-muted' : 'text-[#777777]'}`}>
                          ENTREGAR EM
                        </Text>
                        <Text className={`mt-0.5 text-xs font-bold ${dark ? 'text-white' : 'text-[#242424]'}`}>
                          Meu bairro · endereço de entrega
                        </Text>
                      </View>
                      <Icon name="chevron-down" size={14} color={dark ? '#AAA69D' : '#777777'} />
                    </View>

                    <Text
                      className={`mb-2 mt-4 text-[10px] font-bold tracking-wider ${
                        dark ? 'text-muted' : 'text-[#777777]'
                      }`}
                    >
                      PAGAMENTO
                    </Text>
                    <View className="flex-row gap-2">
                      {([
                        ['pix', 'Pix', 'zap'],
                        ['card', 'Cartão', 'credit-card'],
                      ] as const).map(([key, label, icon]) => {
                        const active = paymentMethod === key;
                        return (
                          <ScalePressable
                            key={key}
                            scaleTo={0.96}
                            accessibilityRole="button"
                            accessibilityState={{ selected: active }}
                            onPress={() => setPaymentMethod(key)}
                            className={`flex-1 flex-row items-center justify-center rounded-xl border py-3 ${
                              active
                                ? 'border-accent bg-accent/10'
                                : dark
                                  ? 'border-white/[0.08] bg-raised'
                                  : 'border-[#E8E5E0] bg-[#FAF9F7]'
                            }`}
                          >
                            <Icon
                              name={icon === 'zap' ? 'zap' : 'dollar'}
                              size={14}
                              color={active ? '#FF6A00' : dark ? '#AAA69D' : '#777777'}
                            />
                            <Text
                              className={`ml-2 text-xs font-bold ${
                                active
                                  ? 'text-[#C24B00]'
                                  : dark
                                    ? 'text-stone-300'
                                    : 'text-[#555555]'
                              }`}
                            >
                              {label}
                            </Text>
                          </ScalePressable>
                        );
                      })}
                    </View>

                    <ScalePressable
                      scaleTo={0.97}
                      accessibilityRole="button"
                      onPress={() => {
                        setOrderPlaced(true);
                        setCheckoutOpen(false);
                        clearCart();
                      }}
                      className="mt-4 h-12 flex-row items-center justify-center rounded-xl bg-accent"
                    >
                      <Text className="text-xs font-bold text-white">
                        Confirmar pedido · {formatCurrency(subtotal + 9.9)}
                      </Text>
                    </ScalePressable>
                  </View>
                </FadeInView>
              ) : null}

              {orderPlaced ? (
                <FadeInView duration={260} offsetY={8}>
                  <View
                    accessibilityRole="alert"
                    className={`mt-3 flex-row items-center rounded-xl border px-3.5 py-3 ${
                      dark
                        ? 'border-emerald-400/20 bg-emerald-400/[0.08]'
                        : 'border-emerald-200 bg-emerald-50'
                    }`}
                  >
                    <Icon name="check" size={16} color="#10B981" />
                    <Text
                      className={`ml-2 flex-1 text-[11px] font-semibold ${
                        dark ? 'text-emerald-100' : 'text-emerald-800'
                      }`}
                    >
                      Pedido confirmado! As lojas foram notificadas.
                    </Text>
                  </View>
                </FadeInView>
              ) : checkoutNotice ? (
                <FadeInView duration={240} offsetY={6}>
                  <Text
                    accessibilityRole="alert"
                    className={`mt-3 text-center text-[11px] font-medium ${
                      dark ? 'text-orange-200' : 'text-[#C24B00]'
                    }`}
                  >
                    O pagamento ainda não está disponível. Seu pedido não foi
                    enviado.
                  </Text>
                </FadeInView>
              ) : null}
            </FadeInView>
          </>
        ) : (
          <FadeInView delay={80} offsetY={14}>
            <View
              className={`relative mt-6 items-center overflow-hidden rounded-[24px] border px-6 py-10 ${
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
                opacity={dark ? 0.12 : 0.08}
                cy="30%"
                r="45%"
              />
              <BreathingFloat distance={4} duration={2600}>
                <View
                  className={`h-14 w-14 items-center justify-center rounded-full ${
                    dark ? 'bg-orange-400/[0.12]' : 'bg-orange-50'
                  }`}
                >
                  <Icon
                    name="bag"
                    size={25}
                    color={dark ? '#FF9D4C' : '#E05800'}
                  />
                </View>
              </BreathingFloat>
              <Text
                className={`mt-4 text-lg font-bold ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                Ainda sem descobertas
              </Text>
              <Text
                className={`mb-5 mt-1.5 max-w-[250px] text-center text-xs leading-[18px] ${
                  dark ? 'text-muted' : 'text-[#666666]'
                }`}
              >
                Explore os produtos locais e guarde aqui o que chamou a sua
                atenção.
              </Text>
              <Link href="/catalog" asChild>
                <Pressable
                  className="rounded-xl bg-accent px-5 py-3 active:scale-[0.97]"
                  style={{
                    shadowColor: '#FF6A00',
                    shadowOpacity: 0.35,
                    shadowRadius: 8,
                    shadowOffset: { width: 0, height: 3 },
                    elevation: 3,
                  }}
                >
                  <Text className="text-xs font-bold text-white">
                    Explorar produtos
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
