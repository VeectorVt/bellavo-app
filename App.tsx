import { StatusBar } from 'expo-status-bar';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRef, useState } from 'react';

type Message = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  product?: boolean;
};

const initialMessages: Message[] = [
  { id: 1, role: 'user', text: 'Quero um fone de ouvido premium', },
  {
    id: 2,
    role: 'assistant',
    text: 'Encontrei uma opção premium que pode te interessar!',
    product: true,
  },
  { id: 3, role: 'assistant', text: 'Posso te ajudar com mais alguma coisa?' },
];

export default function App() {
  const [messages, setMessages] = useState(initialMessages);
  const [query, setQuery] = useState('');
  const [cartItems, setCartItems] = useState(0);
  const [notice, setNotice] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  function sendMessage(value = query) {
    const text = value.trim();
    if (!text) return;

    const isHeadphoneSearch = /fone|ouvido|headphone/i.test(text);
    setMessages((current) => [
      ...current,
      { id: Date.now(), role: 'user', text },
      {
        id: Date.now() + 1,
        role: 'assistant',
        text: isHeadphoneSearch
          ? 'Achei esta opção no nosso catálogo de demonstração:'
          : 'Estou em modo demonstração. Assim que o catálogo estiver integrado, vou buscar opções reais para você.',
        product: isHeadphoneSearch,
      },
    ]);
    setQuery('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }

  function addToCart() {
    setCartItems((count) => count + 1);
    setNotice('Fone Bellavo Pro adicionado à sua sacola');
    setTimeout(() => setNotice(''), 2600);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" backgroundColor={colors.background} />
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.wordmark}>Bellavo</Text>
            <View style={styles.smile} />
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Perfil"
            onPress={() =>
              Alert.alert('Perfil Bellavo', 'Esta área será conectada na próxima etapa.')
            }
            style={styles.profileButton}
          >
            <Text style={styles.profileIcon}>♙</Text>
            {cartItems > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartItems}</Text>
              </View>
            )}
          </Pressable>
        </View>

        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => sendMessage()}
            placeholder="Buscar produtos, lojas ou marcas..."
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            style={styles.searchInput}
          />
          <Text style={styles.sparkle}>✦</Text>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.conversation}
          contentContainerStyle={styles.conversationContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.welcome}>
            <Text style={styles.welcomeEyebrow}>SEU ASSISTENTE DE COMPRAS</Text>
            <Text style={styles.welcomeTitle}>Oi, Victor. O que você procura?</Text>
          </View>

          {messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageRow,
                message.role === 'user' && styles.userMessageRow,
              ]}
            >
              {message.role === 'assistant' && (
                <View style={styles.botAvatar}>
                  <Text style={styles.botAvatarText}>B</Text>
                </View>
              )}
              <View
                style={[
                  styles.messageColumn,
                  message.role === 'user' && styles.userMessageColumn,
                ]}
              >
                <View
                  style={[
                    styles.bubble,
                    message.role === 'user' ? styles.userBubble : styles.assistantBubble,
                  ]}
                >
                  <Text style={styles.bubbleText}>{message.text}</Text>
                  <View style={styles.messageMeta}>
                    <Text style={styles.messageTime}>09:41</Text>
                    {message.role === 'user' && (
                      <Text style={styles.readReceipt}>✓✓</Text>
                    )}
                  </View>
                </View>
                {message.product && <ProductCard onAdd={addToCart} />}
              </View>
            </View>
          ))}
          <View style={styles.demoNote}>
            <Text style={styles.demoNoteText}>
              Respostas e catálogo ilustrativos · integração com backend pendente
            </Text>
          </View>
        </ScrollView>

        {notice ? (
          <View style={styles.toast}>
            <Text style={styles.toastCheck}>✓</Text>
            <Text style={styles.toastText}>{notice}</Text>
          </View>
        ) : null}

        <View style={styles.composer}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => sendMessage()}
            placeholder="Digite sua mensagem..."
            placeholderTextColor={colors.muted}
            returnKeyType="send"
            style={styles.composerInput}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Enviar mensagem"
            onPress={() => sendMessage()}
            style={({ pressed }) => [
              styles.sendButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.sendIcon}>➤</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function ProductCard({ onAdd }: { onAdd: () => void }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <View style={styles.productCard}>
      <View style={styles.productImageFrame}>
        {!imageFailed ? (
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
            }}
            onError={() => setImageFailed(true)}
            resizeMode="cover"
            style={styles.productImage}
          />
        ) : (
          <View style={styles.imageFallback}>
            <Text style={styles.headphoneGlyph}>♫</Text>
            <Text style={styles.imageFallbackLabel}>BELLAVO AUDIO</Text>
          </View>
        )}
        <View style={styles.imageTag}>
          <Text style={styles.imageTagText}>DESTAQUE</Text>
        </View>
      </View>

      <View style={styles.productDetails}>
        <View style={styles.productTitleRow}>
          <View style={styles.productTitleGroup}>
            <Text style={styles.productEyebrow}>BELLAVO AUDIO</Text>
            <Text style={styles.productTitle}>Fone Bellavo Pro</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
            }
            onPress={() => setIsFavorite((favorite) => !favorite)}
            style={styles.favoriteButton}
          >
            <Text
              style={[
                styles.favoriteIcon,
                isFavorite && styles.favoriteIconActive,
              ]}
            >
              {isFavorite ? '♥' : '♡'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.ratingRow}>
          <Text style={styles.ratingStar}>★</Text>
          <Text style={styles.ratingValue}>4,8</Text>
          <Text style={styles.ratingCount}>(582 avaliações)</Text>
          <View style={styles.sellerDot} />
          <Text style={styles.sellerLabel}>Mais vendido</Text>
        </View>

        <View style={styles.featureList}>
          <Feature icon="♫" text="Som Hi-Fi com graves profundos" />
          <Feature icon="ᛒ" text="Bluetooth 5.3" />
          <Feature icon="▯" text="Até 60h de bateria" />
          <Feature icon="♩" text="Cancelamento de ruído" />
        </View>

        <View style={styles.divider} />

        <View style={styles.priceRow}>
          <View>
            <Text style={styles.productPrice}>R$ 749,00</Text>
            <Text style={styles.installments}>ou 10x de R$ 74,90 sem juros</Text>
          </View>
          <View style={styles.shippingPill}>
            <Text style={styles.shippingText}>Entrega rápida</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={onAdd}
          style={({ pressed }) => [
            styles.buyButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buyCartIcon}>＋</Text>
          <Text style={styles.buyButtonText}>Adicionar à sacola</Text>
        </Pressable>
        <Text style={styles.secureNote}>Compra segura · pagamento protegido</Text>
      </View>
    </View>
  );
}

function Feature({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.featureRow}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const colors = {
  background: '#080808',
  surface: '#111111',
  surfaceRaised: '#171717',
  border: '#292929',
  text: '#F6F5F3',
  muted: '#888783',
  orange: '#FF6A00',
  orangeSoft: '#FF8A33',
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 66,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wordmark: {
    color: colors.orange,
    fontSize: 33,
    fontStyle: 'italic',
    fontWeight: '900',
    letterSpacing: -1.7,
    lineHeight: 36,
  },
  smile: {
    width: 43,
    height: 8,
    borderBottomWidth: 3,
    borderColor: colors.orange,
    borderRadius: 20,
    alignSelf: 'center',
    marginTop: -3,
  },
  profileButton: {
    width: 42,
    height: 42,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#51301E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIcon: {
    color: colors.text,
    fontSize: 24,
    lineHeight: 28,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -5,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
  },
  searchBar: {
    height: 48,
    marginHorizontal: 20,
    marginBottom: 8,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  searchIcon: {
    color: '#A5A39F',
    fontSize: 28,
    lineHeight: 30,
    marginRight: 7,
    transform: [{ rotate: '-20deg' }],
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
    paddingVertical: 0,
  },
  sparkle: {
    color: colors.orangeSoft,
    fontSize: 19,
    marginLeft: 8,
  },
  conversation: {
    flex: 1,
  },
  conversationContent: {
    paddingHorizontal: 17,
    paddingTop: 16,
    paddingBottom: 22,
  },
  welcome: {
    marginHorizontal: 4,
    marginBottom: 24,
  },
  welcomeEyebrow: {
    color: colors.orangeSoft,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: 7,
  },
  welcomeTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  userMessageRow: {
    justifyContent: 'flex-end',
  },
  botAvatar: {
    width: 31,
    height: 31,
    marginTop: 2,
    marginRight: 9,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#60381F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botAvatarText: {
    color: colors.orange,
    fontSize: 19,
    fontStyle: 'italic',
    fontWeight: '900',
  },
  messageColumn: {
    flex: 1,
    maxWidth: '91%',
  },
  userMessageColumn: {
    flex: 0,
    maxWidth: '84%',
    alignItems: 'flex-end',
  },
  bubble: {
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: 9,
  },
  userBubble: {
    backgroundColor: '#1C1C1C',
    borderWidth: 1,
    borderColor: '#303030',
    borderTopRightRadius: 7,
  },
  assistantBubble: {
    backgroundColor: '#161616',
    borderWidth: 1,
    borderColor: '#262626',
    borderTopLeftRadius: 7,
  },
  bubbleText: {
    color: '#F0EFED',
    fontSize: 15,
    lineHeight: 22,
  },
  messageMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
    gap: 5,
  },
  messageTime: {
    color: '#777671',
    fontSize: 11,
  },
  readReceipt: {
    color: colors.orange,
    fontSize: 12,
    fontWeight: '700',
  },
  productCard: {
    marginTop: 10,
    overflow: 'hidden',
    borderRadius: 19,
    borderWidth: 1,
    borderColor: '#30302F',
    backgroundColor: '#131313',
  },
  productImageFrame: {
    height: 174,
    position: 'relative',
    backgroundColor: '#22201E',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1B1A18',
  },
  headphoneGlyph: {
    color: colors.orange,
    fontSize: 59,
    lineHeight: 68,
  },
  imageFallbackLabel: {
    color: '#B3B0AA',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
  },
  imageTag: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(9, 9, 9, 0.78)',
    borderWidth: 1,
    borderColor: 'rgba(255, 106, 0, 0.38)',
  },
  imageTagText: {
    color: '#FF9A53',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  productDetails: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 12,
  },
  productTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productTitleGroup: {
    flex: 1,
  },
  productEyebrow: {
    color: colors.orangeSoft,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 4,
  },
  productTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  favoriteButton: {
    width: 34,
    height: 34,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteIcon: {
    color: '#D5D3D0',
    fontSize: 21,
    lineHeight: 25,
  },
  favoriteIconActive: {
    color: colors.orange,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
  },
  ratingStar: {
    color: colors.orange,
    fontSize: 15,
    marginRight: 4,
  },
  ratingValue: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  ratingCount: {
    color: colors.muted,
    fontSize: 11,
    marginLeft: 5,
  },
  sellerDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    marginHorizontal: 7,
    backgroundColor: '#65635F',
  },
  sellerLabel: {
    color: '#A7A49F',
    fontSize: 10,
  },
  featureList: {
    gap: 9,
    marginTop: 17,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureIcon: {
    width: 23,
    color: '#E8E6E2',
    fontSize: 16,
    textAlign: 'center',
    marginRight: 7,
  },
  featureText: {
    color: '#C4C1BC',
    fontSize: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#2A2A29',
    marginTop: 15,
    marginBottom: 13,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productPrice: {
    color: colors.text,
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  installments: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 3,
  },
  shippingPill: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#1F241F',
    borderWidth: 1,
    borderColor: '#344033',
  },
  shippingText: {
    color: '#A9C19D',
    fontSize: 9,
    fontWeight: '700',
  },
  buyButton: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.orange,
    borderRadius: 13,
    marginTop: 15,
  },
  buttonPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },
  buyCartIcon: {
    color: '#fff',
    fontSize: 25,
    lineHeight: 27,
    marginRight: 8,
    fontWeight: '400',
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  secureNote: {
    color: '#777671',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 9,
  },
  demoNote: {
    alignItems: 'center',
    paddingTop: 2,
    paddingBottom: 8,
  },
  demoNoteText: {
    color: '#696762',
    fontSize: 9,
    textAlign: 'center',
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 18,
    marginBottom: 8,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#37533A',
    backgroundColor: '#172019',
  },
  toastCheck: {
    color: '#8DD99A',
    fontSize: 14,
    fontWeight: '800',
    marginRight: 8,
  },
  toastText: {
    color: '#D3E5D2',
    fontSize: 12,
    fontWeight: '600',
  },
  composer: {
    minHeight: 60,
    marginHorizontal: 17,
    marginTop: 5,
    marginBottom: 8,
    paddingLeft: 17,
    paddingRight: 6,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 31,
    borderWidth: 1,
    borderColor: '#30302F',
    backgroundColor: '#111111',
  },
  composerInput: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
    paddingVertical: 12,
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#38322D',
  },
  sendIcon: {
    color: colors.orange,
    fontSize: 21,
    transform: [{ rotate: '-30deg' }],
  },
});
