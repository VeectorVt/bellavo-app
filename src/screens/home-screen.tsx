import { Link } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { AppShell } from '../components/app-shell';
import { CatalogSearch } from '../components/catalog-search';
import { ChatMessage, type Message } from '../components/chat-message';
import { Icon, type IconName } from '../components/icon';
import {
  FadeInView,
  ScalePressable,
  TypingDots,
  formatTimeNow,
  getGreeting,
} from '../components/motion';
import { AmbientGlow } from '../components/surface-glow';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';
import { formatCurrency, type Product } from '../types/marketplace';

const quickSuggestions: { label: string; icon: IconName }[] = [
  { label: 'Fone', icon: 'zap' },
  { label: 'Vela', icon: 'home' },
  { label: 'Lavanda', icon: 'sparkles' },
  { label: 'Bolsa', icon: 'bag' },
];

function createInitialMessages(): Message[] {
  return [
    {
      id: 1,
      role: 'assistant',
      text: 'O que você está procurando? Busco opções no catálogo da Bellavo.',
      timestamp: formatTimeNow(),
    },
  ];
}

export default function HomeScreen() {
  const [messages, setMessages] = useState<Message[]>(createInitialMessages);
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [notice, setNotice] = useState('');
  const nextMessageId = useRef(2);
  const scrollRef = useRef<ScrollViewInstance | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { addToCart, products, cartItems, session } = useMarketplace();
  const { theme } = useAppTheme();
  const light = theme === 'light';
  const hasQuery = query.trim().length > 0;
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages, isSearching]);

  useEffect(
    () => () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
      if (replyTimer.current) clearTimeout(replyTimer.current);
    },
    [],
  );

  function submitQuery(rawText: string) {
    const text = rawText.trim();
    if (!text) return;

    const userId = nextMessageId.current;
    const assistantId = userId + 1;
    nextMessageId.current += 2;
    const time = formatTimeNow();

    setMessages((current) => [
      ...current,
      { id: userId, role: 'user', text, timestamp: time },
    ]);
    setQuery('');
    setIsSearching(true);

    if (replyTimer.current) clearTimeout(replyTimer.current);
    replyTimer.current = setTimeout(() => {
      const matchedProduct = findMatchingProduct(products, text);
      setMessages((current) => [
        ...current,
        {
          id: assistantId,
          role: 'assistant',
          text: matchedProduct
            ? 'Encontrei esta opção no catálogo:'
            : 'Não encontrei esse produto. Tente buscar por nome, categoria ou loja.',
          product: matchedProduct,
          timestamp: formatTimeNow(),
        },
      ]);
      setIsSearching(false);
    }, 380);
  }

  function addProductToCart(productId: string) {
    const product = products.find((candidate) => candidate.id === productId);
    if (!product) return;

    addToCart(productId);
    setNotice(`${product.name} adicionado à sua sacola`);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(''), 2600);
  }

  return (
    <AppShell roles={['customer']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View className="pt-3">
          <CatalogSearch light={light} />
          <View
            className={`mx-5 -mt-0.5 mb-2 flex-row rounded-full border p-1 ${
              light
                ? 'border-[#E8E5E0] bg-white'
                : 'border-white/[0.08] bg-white/[0.03]'
            }`}
            style={
              light
                ? {
                    shadowColor: '#000',
                    shadowOpacity: 0.04,
                    shadowRadius: 6,
                    shadowOffset: { width: 0, height: 2 },
                    elevation: 1,
                  }
                : undefined
            }
          >
            <View
              className="flex-1 flex-row items-center justify-center rounded-full bg-accent py-2.5"
              style={{
                shadowColor: '#FF6A00',
                shadowOpacity: 0.3,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 2 },
                elevation: 2,
              }}
            >
              <Icon name="sparkles" size={14} color="#fff" />
              <Text className="ml-2 text-xs font-bold text-white">
                Assistente
              </Text>
            </View>
            <Link href="/catalog" asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Ver modo lojas e produtos"
                className="flex-1 flex-row items-center justify-center rounded-full py-2.5 active:opacity-70"
              >
                <Icon
                  name="store"
                  size={14}
                  color={light ? '#777777' : '#AFAAA1'}
                />
                <Text
                  className={`ml-2 text-xs font-semibold ${
                    light ? 'text-[#666666]' : 'text-stone-300'
                  }`}
                >
                  Lojas
                </Text>
              </Pressable>
            </Link>
          </View>
        </View>

        <ScrollView
          ref={scrollRef}
          className="flex-1"
          contentContainerClassName="px-4 pb-5 pt-4"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <FadeInView delay={40} offsetY={10} className="mb-5 px-1">
            <Text
              className={`mb-1.5 text-[10px] font-extrabold tracking-[1.8px] ${
                light ? 'text-[#E05800]' : 'text-orange-300'
              }`}
            >
              BUSCA NO CATÁLOGO
            </Text>
            <Text
              className={`text-xl font-bold tracking-tight ${
                light ? 'text-[#242424]' : 'text-white'
              }`}
            >
              {getGreeting()}, {session?.name}. O que você procura?
            </Text>

            <View
              className={`mt-3 flex-row items-center rounded-2xl border px-3 py-2.5 ${
                light
                  ? 'border-[#E8E5E0] bg-white'
                  : 'border-white/[0.08] bg-card'
              }`}
            >
              <View className="mr-2.5 h-8 w-8 items-center justify-center rounded-xl bg-accent/10">
                <Icon name="delivery" size={16} color="#FF6A00" />
              </View>
              <View className="flex-1">
                <Text
                  className={`text-[10px] font-bold ${
                    light ? 'text-[#242424]' : 'text-white'
                  }`}
                >
                  Descubra + receba no seu bairro
                </Text>
                <Text
                  className={`mt-0.5 text-[9px] ${
                    light ? 'text-[#777777]' : 'text-muted'
                  }`}
                >
                  Pesquisa inteligente com entrega local
                </Text>
              </View>
              <Icon name="navigation" size={14} color="#FF6A00" />
            </View>

            <View className="mt-3 flex-row flex-wrap gap-2">
              {quickSuggestions.map((item) => (
                <ScalePressable
                  key={item.label}
                  scaleTo={0.93}
                  accessibilityRole="button"
                  accessibilityLabel={`Buscar ${item.label}`}
                  onPress={() => submitQuery(item.label)}
                  className={`flex-row items-center gap-1.5 rounded-full border px-3 py-1.5 ${
                    light
                      ? 'border-[#E8E5E0] bg-white'
                      : 'border-white/[0.10] bg-card'
                  }`}
                >
                  <Icon
                    name={item.icon}
                    size={12}
                    color={light ? '#E05800' : '#FFB273'}
                  />
                  <Text
                    className={`text-[11px] font-semibold ${
                      light ? 'text-[#3D3D3D]' : 'text-stone-200'
                    }`}
                  >
                    {item.label}
                  </Text>
                </ScalePressable>
              ))}
            </View>
          </FadeInView>

          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              onAddProduct={addProductToCart}
            />
          ))}

          {isSearching ? (
            <FadeInView duration={220} offsetY={6} className="mb-4 flex-row items-start">
              <View className="relative mr-2 mt-0.5 h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-accent/40 bg-accent/[0.08]">
                <AmbientGlow color="#FF6A00" opacity={0.28} />
                <Text className="text-base font-black italic text-accent">B</Text>
              </View>
              <View
                className={`rounded-[18px] rounded-tl-md border px-4 py-3 ${
                  light
                    ? 'border-[#E8E5E0] bg-[#EFEEE9]'
                    : 'border-stroke bg-panel'
                }`}
              >
                <TypingDots color="#FF6A00" />
              </View>
            </FadeInView>
          ) : null}
        </ScrollView>

        {cartCount > 0 && !notice ? (
          <FadeInView duration={220} offsetY={6}>
            <Link href="/cart" asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Ver sacola"
                className="mx-4 mb-1.5 flex-row items-center justify-between rounded-xl bg-accent px-3.5 py-2.5 active:opacity-90"
                style={{
                  shadowColor: '#FF6A00',
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: 3,
                }}
              >
                <View className="flex-row items-center gap-2">
                  <View className="h-5 min-w-[20px] items-center justify-center rounded-md bg-white/25 px-1">
                    <Text className="text-[10px] font-black text-white">
                      {cartCount}
                    </Text>
                  </View>
                  <Text className="text-xs font-bold text-white">
                    Ver sacola
                  </Text>
                </View>
                <View className="flex-row items-center gap-1.5">
                  <Text className="text-xs font-black text-white">
                    {formatCurrency(cartSubtotal)}
                  </Text>
                  <Icon name="arrow-right" size={14} color="#FFFFFF" />
                </View>
              </Pressable>
            </Link>
          </FadeInView>
        ) : null}

        {notice ? (
          <FadeInView duration={260} offsetY={10}>
            <View
              className={`mx-4 mb-2 flex-row items-center rounded-xl border px-3 py-2.5 ${
                light
                  ? 'border-emerald-200 bg-emerald-50'
                  : 'border-green-900 bg-green-950'
              }`}
            >
              <Icon
                name="check"
                size={14}
                color={light ? '#059669' : '#6EE7B7'}
                strokeWidth={2.5}
              />
              <Text
                className={`ml-2 text-xs font-semibold ${
                  light ? 'text-emerald-800' : 'text-green-100'
                }`}
              >
                {notice}
              </Text>
            </View>
          </FadeInView>
        ) : null}

        <View
          className={`mx-4 mb-2 mt-1 min-h-[58px] flex-row items-center rounded-full border pl-4 pr-1.5 ${
            inputFocused
              ? light
                ? 'border-accent bg-white'
                : 'border-accent/80 bg-panel'
              : light
                ? 'border-[#E8E5E0] bg-white'
                : 'border-stroke bg-panel'
          }`}
          style={
            inputFocused
              ? {
                  shadowColor: '#FF6A00',
                  shadowOpacity: light ? 0.16 : 0.25,
                  shadowRadius: 10,
                  shadowOffset: { width: 0, height: 2 },
                  elevation: 3,
                }
              : light
                ? {
                    shadowColor: '#000',
                    shadowOpacity: 0.05,
                    shadowRadius: 8,
                    shadowOffset: { width: 0, height: 2 },
                    elevation: 2,
                  }
                : undefined
          }
        >
          <TextInput
            value={query}
            onChangeText={setQuery}
            onFocus={() => setInputFocused(true)}
            onBlur={() => setInputFocused(false)}
            onSubmitEditing={() => submitQuery(query)}
            placeholder="Nome, categoria ou loja..."
            placeholderTextColor={light ? '#888888' : '#888783'}
            returnKeyType="send"
            className={`flex-1 py-3 text-sm ${
              light ? 'text-[#242424]' : 'text-white'
            }`}
          />
          <ScalePressable
            scaleTo={0.88}
            accessibilityRole="button"
            accessibilityLabel="Enviar mensagem"
            onPress={() => submitQuery(query)}
            className={`h-11 w-11 items-center justify-center rounded-full border ${
              hasQuery
                ? 'border-accent bg-accent'
                : light
                  ? 'border-[#E8E5E0] bg-[#F3F1EC]'
                  : 'border-stroke bg-raised'
            }`}
          >
            <Icon
              name="arrow-right"
              size={18}
              color={hasQuery ? '#FFFFFF' : light ? '#888888' : '#FF7A1A'}
              strokeWidth={2.2}
            />
          </ScalePressable>
        </View>
      </KeyboardAvoidingView>
    </AppShell>
  );
}

function findMatchingProduct(products: Product[], query: string) {
  const terms = query
    .toLocaleLowerCase('pt-BR')
    .split(/\s+/)
    .filter((term) => term.length >= 3);

  if (terms.length === 0) return undefined;

  return products
    .map((product) => {
      const searchableText = [
        product.name,
        product.category,
        product.description,
        product.sellerName,
      ]
        .join(' ')
        .toLocaleLowerCase('pt-BR');

      return {
        product,
        score: terms.filter((term) => searchableText.includes(term)).length,
      };
    })
    .filter((result) => result.score > 0)
    .sort((left, right) => right.score - left.score)[0]?.product;
}
