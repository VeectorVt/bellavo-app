export type UserRole = 'customer' | 'merchant' | 'courier';

export type RoleDefinition = {
  id: UserRole;
  title: string;
  shortTitle: string;
  description: string;
  benefits: string[];
  icon: 'bag' | 'store' | 'truck';
};

export const roleDefinitions: RoleDefinition[] = [
  {
    id: 'customer',
    title: 'Quero comprar',
    shortTitle: 'Cliente',
    description: 'Descubra produtos de lojas locais e receba em casa.',
    benefits: ['Explore lojas próximas', 'Acompanhe seus pedidos'],
    icon: 'bag',
  },
  {
    id: 'merchant',
    title: 'Quero vender',
    shortTitle: 'Lojista',
    description: 'Divulgue seus produtos e acompanhe o desempenho da loja.',
    benefits: ['Publique seu catálogo', 'Gerencie seus produtos'],
    icon: 'store',
  },
  {
    id: 'courier',
    title: 'Quero entregar',
    shortTitle: 'Entregador',
    description: 'Encontre entregas na sua região e acompanhe seus ganhos.',
    benefits: ['Escolha entregas disponíveis', 'Organize suas entregas'],
    icon: 'truck',
  },
];

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  sellerName: string;
  price: number;
  previousPrice?: number;
  rating: number;
  reviewCount: number;
  imageUrl?: string;
  isFeatured?: boolean;
};

export type NewProduct = Pick<
  Product,
  'name' | 'description' | 'category' | 'price'
>;

export type CartItem = {
  product: Product;
  quantity: number;
};

export type DeliveryStatus = 'available' | 'accepted' | 'delivered';

export type Delivery = {
  id: string;
  merchant: string;
  neighborhood: string;
  distance: string;
  fee: number;
  status: DeliveryStatus;
};

export type UserSession = {
  name: string;
  businessName?: string;
  role: UserRole;
  authProvider: 'demo';
};

export const featuredProduct: Product = {
  id: 'bellavo-pro-headphones',
  name: 'Fone Bellavo Pro',
  description: 'Som Hi-Fi, cancelamento de ruído e até 60 horas de bateria.',
  category: 'Eletrônicos',
  sellerName: 'Bellavo Audio',
  price: 749,
  previousPrice: 899,
  rating: 4.8,
  reviewCount: 582,
  imageUrl:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
  isFeatured: true,
};

export const initialProducts: Product[] = [
  featuredProduct,
  {
    id: 'bellavo-soy-candle',
    name: 'Vela de soja artesanal',
    description: 'Feita em pequenos lotes com fragrâncias botânicas.',
    category: 'Casa',
    sellerName: 'Ateliê Victor',
    price: 74,
    rating: 4.9,
    reviewCount: 24,
  },
  {
    id: 'lavender-essential-oil',
    name: 'Óleo essencial de lavanda',
    description: 'Aromaterapia natural para desacelerar a rotina.',
    category: 'Bem-estar',
    sellerName: 'Casa Botânica',
    price: 68.9,
    rating: 4.9,
    reviewCount: 86,
  },
  {
    id: 'crossbody-bag',
    name: 'Bolsa tiracolo em couro',
    description: 'Uma peça versátil feita à mão por artesãos locais.',
    category: 'Acessórios',
    sellerName: 'Ateliê Aurora',
    price: 289,
    rating: 4.7,
    reviewCount: 41,
  },
];

export const initialDeliveries: Delivery[] = [
  {
    id: 'BB-2048',
    merchant: 'Bellavo Audio',
    neighborhood: 'Pinheiros',
    distance: '1,4 km',
    fee: 12.5,
    status: 'available',
  },
  {
    id: 'BB-2047',
    merchant: 'Casa Botânica',
    neighborhood: 'Vila Madalena',
    distance: '2,1 km',
    fee: 16,
    status: 'available',
  },
  {
    id: 'BB-2046',
    merchant: 'Ateliê Aurora',
    neighborhood: 'Jardins',
    distance: '3,2 km',
    fee: 21,
    status: 'delivered',
  },
];

export function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function parsePrice(value: string) {
  const cleaned = value.trim().replace(/[^\d.,]/g, '');
  const lastSeparator = Math.max(cleaned.lastIndexOf(','), cleaned.lastIndexOf('.'));

  if (lastSeparator === -1) return Number(cleaned);

  const decimalPart = cleaned.slice(lastSeparator + 1);
  const hasBothSeparators = cleaned.includes(',') && cleaned.includes('.');
  const hasDecimalPart = decimalPart.length > 0 && decimalPart.length <= 2;
  const isDecimalSeparator = hasBothSeparators || hasDecimalPart;

  if (!isDecimalSeparator) return Number(cleaned.replace(/[.,]/g, ''));

  const wholePart = cleaned.slice(0, lastSeparator).replace(/[.,]/g, '');
  return Number(`${wholePart || '0'}.${decimalPart}`);
}
