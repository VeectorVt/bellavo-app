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
    description: 'Descubra produtos de lojas locais e monte sua sacola.',
    benefits: ['Explore lojas locais', 'Monte sua sacola'],
    icon: 'bag',
  },
  {
    id: 'merchant',
    title: 'Quero vender',
    shortTitle: 'Lojista',
    description: 'Divulgue seus produtos e organize a vitrine da sua loja.',
    benefits: ['Divulgue seus produtos', 'Organize sua vitrine'],
    icon: 'store',
  },
  {
    id: 'courier',
    title: 'Quero entregar',
    shortTitle: 'Entregador',
    description: 'Acompanhe entregas disponíveis e pedidos aceitos na sua região.',
    benefits: ['Encontre oportunidades', 'Acompanhe entregas aceitas'],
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
  imageUrl: string;
  estimatedArrival?: string;
  itemCount?: number;
};

export type UserSession = {
  subject?: string;
  name: string;
  email?: string;
  avatarUrl?: string;
  businessName?: string;
  role: UserRole;
  authProvider: 'guest' | 'google';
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
    imageUrl:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80',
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
    imageUrl:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80',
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
    imageUrl:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
  },
];

export const initialDeliveries: Delivery[] = [
  {
    id: '1024',
    merchant: 'Bellavo Audio',
    neighborhood: 'Pinheiros',
    distance: '1,8 km',
    fee: 12.9,
    status: 'available',
    imageUrl:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
    estimatedArrival: '18-25 min',
    itemCount: 2,
  },
  {
    id: '1025',
    merchant: 'Ateliê Victor',
    neighborhood: 'Vila Madalena',
    distance: '2,4 km',
    fee: 14.5,
    status: 'available',
    imageUrl:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=500&q=80',
    estimatedArrival: '22-30 min',
    itemCount: 1,
  },
  {
    id: '1026',
    merchant: 'Casa Botânica',
    neighborhood: 'Perdizes',
    distance: '3,1 km',
    fee: 16,
    status: 'available',
    imageUrl:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=500&q=80',
    estimatedArrival: '28-35 min',
    itemCount: 3,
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
