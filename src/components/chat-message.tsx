import { Text, View } from 'react-native';
import { ProductCard } from './product-card';
import type { Product } from '../types/marketplace';

export type Message = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  product?: Product;
};

type ChatMessageProps = {
  message: Message;
  onAddProduct: (productId: string) => void;
};

export function ChatMessage({ message, onAddProduct }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const product = message.product;

  return (
    <View className={`mb-4 flex-row items-start ${isUser ? 'justify-end' : ''}`}>
      {!isUser ? (
        <View className="mr-2 mt-0.5 h-8 w-8 items-center justify-center rounded-full border border-orange-900">
          <Text className="text-lg font-black italic text-accent">B</Text>
        </View>
      ) : null}
      <View className={`max-w-[91%] flex-1 ${isUser ? 'max-w-[84%] flex-none items-end' : ''}`}>
        <View
          className={`rounded-[18px] border px-4 pb-2.5 pt-3 ${
            isUser
              ? 'rounded-tr-md border-stroke bg-raised'
              : 'rounded-tl-md border-stroke bg-panel'
          }`}
        >
          <Text className="text-[15px] leading-[22px] text-stone-100">
            {message.text}
          </Text>
          <View className="mt-1 flex-row items-center justify-end gap-1">
            <Text className="text-[11px] text-muted">09:41</Text>
            {isUser ? (
              <Text className="text-xs font-bold text-accent">✓✓</Text>
            ) : null}
          </View>
        </View>
        {product ? (
          <ProductCard
            product={product}
            onAdd={() => onAddProduct(product.id)}
          />
        ) : null}
      </View>
    </View>
  );
}
