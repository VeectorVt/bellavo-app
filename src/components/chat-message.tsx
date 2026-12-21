import { Text, View } from 'react-native';
import { useAppTheme } from '../context/theme-context';
import type { Product } from '../types/marketplace';
import { FadeInView } from './motion';
import { ProductCard } from './product-card';
import { AmbientGlow } from './surface-glow';

export type Message = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  product?: Product;
  timestamp?: string;
};

type ChatMessageProps = {
  message: Message;
  onAddProduct: (productId: string) => void;
};

export function ChatMessage({ message, onAddProduct }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const product = message.product;
  const { theme } = useAppTheme();
  const light = theme === 'light';

  return (
    <FadeInView
      duration={280}
      offsetY={10}
      className={`mb-4 flex-row items-start ${isUser ? 'justify-end' : ''}`}
    >
      {!isUser ? (
        <View className="relative mr-2 mt-0.5 h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-accent/40 bg-accent/[0.08]">
          <AmbientGlow color="#FF6A00" opacity={0.28} />
          <Text className="text-base font-black italic text-accent">B</Text>
        </View>
      ) : null}
      <View
        className={`max-w-[91%] flex-1 ${
          isUser ? 'max-w-[84%] flex-none items-end' : ''
        }`}
      >
        <View
          className={`rounded-[18px] border px-4 pb-2.5 pt-3 ${
            isUser
              ? `rounded-tr-md ${
                  light
                    ? 'border-[#E8E5E0] bg-white'
                    : 'border-stroke bg-raised'
                }`
              : `rounded-tl-md ${
                  light
                    ? 'border-[#E8E5E0] bg-[#EFEEE9]'
                    : 'border-stroke bg-panel'
                }`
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
          <Text
            className={`text-[15px] leading-[22px] ${
              light ? 'text-[#2C2C2C]' : 'text-stone-100'
            }`}
          >
            {message.text}
          </Text>
          <View className="mt-1 flex-row items-center justify-end gap-1">
            <Text className="text-[10px] text-muted">
              {message.timestamp ?? 'Agora'}
            </Text>
            {isUser ? (
              <Text className="text-xs font-bold text-accent">✓✓</Text>
            ) : null}
          </View>
        </View>
        {product ? (
          <FadeInView
            delay={100}
            duration={300}
            offsetY={12}
            wrapperStyle={{ marginTop: 12, width: '100%' }}
          >
            <ProductCard
              product={product}
              onAdd={() => onAddProduct(product.id)}
            />
          </FadeInView>
        ) : null}
      </View>
    </FadeInView>
  );
}
