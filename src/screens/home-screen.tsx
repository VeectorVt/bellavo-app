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
import { useMarketplace } from '../context/marketplace-context';
import { featuredProduct } from '../types/marketplace';

const initialMessages: Message[] = [
  { id: 1, role: 'user', text: 'Quero um fone de ouvido premium' },
  {
    id: 2,
    role: 'assistant',
    text: 'Encontrei uma opção premium que pode te interessar!',
    product: true,
  },
  { id: 3, role: 'assistant', text: 'Posso te ajudar com mais alguma coisa?' },
];

export default function HomeScreen() {
  const [messages, setMessages] = useState(initialMessages);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const nextMessageId = useRef(initialMessages.length + 1);
  const scrollRef = useRef<ScrollViewInstance | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { addToCart } = useMarketplace();

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  useEffect(
    () => () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    },
    [],
  );

  function sendMessage() {
    const text = query.trim();
    if (!text) return;

    const isHeadphoneSearch = /fone|ouvido|headphone/i.test(text);
    const id = nextMessageId.current;
    nextMessageId.current += 2;
    setMessages((current) => [
      ...current,
      { id, role: 'user', text },
      {
        id: id + 1,
        role: 'assistant',
        text: isHeadphoneSearch
          ? 'Achei esta opção no nosso catálogo de demonstração:'
          : 'Estou em modo demonstração. Assim que o catálogo estiver integrado, vou buscar opções reais para você.',
        product: isHeadphoneSearch,
      },
    ]);
    setQuery('');
  }

  function addProductToCart() {
    addToCart(featuredProduct.id);
    setNotice('Fone Bellavo Pro adicionado à sua sacola');
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(''), 2600);
  }

  return (
    <AppShell roles={['customer']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <CatalogSearch />
        <ScrollView
          ref={scrollRef}
          className="flex-1"
          contentContainerClassName="px-4 pb-5 pt-4"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="mb-6 px-1">
            <Text className="mb-2 text-[10px] font-extrabold tracking-[1.8px] text-orange-300">
              SEU ASSISTENTE DE COMPRAS
            </Text>
            <Text className="text-xl font-bold tracking-tight text-white">
              Oi, Victor. O que você procura?
            </Text>
          </View>

          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              onAddProduct={addProductToCart}
            />
          ))}

          <View className="items-center pb-2">
            <Text className="text-center text-[9px] text-muted">
              Respostas e catálogo ilustrativos · integração com backend pendente
            </Text>
          </View>
        </ScrollView>

        {notice ? (
          <View className="mx-4 mb-2 flex-row items-center rounded-xl border border-green-900 bg-green-950 px-3 py-2.5">
            <Text className="mr-2 text-sm font-extrabold text-green-300">✓</Text>
            <Text className="text-xs font-semibold text-green-100">{notice}</Text>
          </View>
        ) : null}

        <View className="mx-4 mb-2 mt-1 min-h-[60px] flex-row items-center rounded-full border border-stroke bg-panel pl-4 pr-1.5">
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={sendMessage}
            placeholder="Digite sua mensagem..."
            placeholderTextColor="#888783"
            returnKeyType="send"
            className="flex-1 py-3 text-sm text-white"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Enviar mensagem"
            onPress={sendMessage}
            className="h-11 w-11 items-center justify-center rounded-full border border-stroke bg-raised active:opacity-80"
          >
            <Text className="text-xl text-accent">➤</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </AppShell>
  );
}
