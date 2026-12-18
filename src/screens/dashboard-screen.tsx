import { Image } from 'expo-image';
import { Link, Redirect } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { DeliveryCard } from '../components/delivery-card';
import { Icon } from '../components/icon';
import { ProductCard } from '../components/product-card';
import { useMarketplace } from '../context/marketplace-context';
import { type UserRole } from '../types/marketplace';
import { CatalogSearch } from '../components/catalog-search';
import { RouteGuard } from '../components/route-guard';

export default function DashboardScreen() {
  return (
    <RouteGuard>
      <DashboardContent />
    </RouteGuard>
  );
}

function DashboardContent() {
  const { session } = useMarketplace();

  if (!session) return <Redirect href="/login" />;

  if (session.role === 'merchant') return <MerchantDashboard />;
  if (session.role === 'courier') return <CourierDashboard />;
  return <CustomerDashboard />;
}

function CustomerDashboard() {
  const { session, products, addToCart } = useMarketplace();
  const featured = products.find((product) => product.isFeatured) ?? products[0];
  const otherProducts = products
    .filter((product) => product.id !== featured?.id)
    .slice(0, 3);

  return (
    <AppShell roles={['customer']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-7"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-5 pb-5 pt-5">
          <Text className="text-xs font-medium uppercase text-stone-400">
            {new Date().toLocaleDateString('pt-BR', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </Text>
          <Text className="mt-2 text-[26px] font-bold leading-[32px] tracking-tight text-white">
            Oi, {session?.name}.{'\n'}
            <Text className="text-orange-300">O que combina com você?</Text>
          </Text>
        </View>

        <View className="mb-5">
          <CatalogSearch />
        </View>

        <View className="mx-5 mb-6 h-[230px] overflow-hidden rounded-[24px] border border-white/10 bg-card">
          <Image
            accessibilityLabel="Vitrine de uma loja independente"
            source={{
              uri: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=85',
            }}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={300}
            style={{ width: '100%', height: '100%' }}
          />
          <View className="absolute inset-0 bg-black/45" />
          <View className="absolute inset-0 justify-end p-5">
            <View className="flex-row items-center gap-1.5">
              <Icon name="sparkles" size={14} color="#FFC283" />
              <Text className="text-[9px] font-bold tracking-[1.6px] text-orange-100">
                GENTE DAQUI, PRODUTOS ÚNICOS
              </Text>
            </View>
            <Text className="mt-3 max-w-[255px] text-[22px] font-bold leading-[28px] tracking-tight text-white">
              Mais perto de quem faz.
            </Text>
            <Text className="mt-1.5 max-w-[230px] text-xs leading-[18px] text-white/85">
              Encontre boas histórias e descubra o comércio do seu bairro.
            </Text>
            <View className="mt-4 flex-row items-center gap-3">
              <Link href="/catalog" className="rounded-full bg-accent px-4 py-2.5">
                <Text className="text-xs font-bold text-white">Explorar lojas</Text>
              </Link>
              <Text className="text-[10px] font-medium text-white/80">
                Curadoria local
              </Text>
            </View>
          </View>
        </View>

        <View className="mx-5 mb-5 flex-row items-center justify-between">
          <View>
            <Text className="text-lg font-bold text-white">Feito para encantar</Text>
            <Text className="mt-1 text-[11px] text-muted">
              Favoritos de lojas locais
            </Text>
          </View>
          <Link href="/catalog">
            <Text className="text-[11px] font-bold text-orange-300">Ver tudo</Text>
          </Link>
        </View>

        <View className="mx-5 mb-6">
          {featured ? (
            <ProductCard product={featured} onAdd={addToCart} />
          ) : (
            <EmptyMessage text="Estamos preparando novidades para você." />
          )}
        </View>

        <View className="mx-5 mb-3 flex-row items-center justify-between">
          <View>
            <Text className="text-lg font-bold text-white">Descobertas da região</Text>
            <Text className="mt-1 text-[11px] text-muted">
              Pequenos negócios, grandes ideias
            </Text>
          </View>
        </View>
        <View className="mx-5 gap-4">
          {otherProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={addToCart}
            />
          ))}
        </View>

        <Link href="/assistant" asChild>
          <Pressable className="mx-5 mt-5 flex-row items-center justify-between rounded-2xl border border-white/[0.08] bg-card px-4 py-4">
            <View className="flex-row items-center">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-orange-400/[0.12]">
                <Icon name="sparkles" size={18} color="#FF9D4C" />
              </View>
              <View className="ml-3">
                <Text className="text-xs font-bold text-white">
                  Precisa de uma ideia?
                </Text>
                <Text className="mt-0.5 text-[10px] text-muted">
                  Converse com seu assistente de compras
                </Text>
              </View>
            </View>
            <Icon name="arrow-right" size={16} color="#ABA69D" />
          </Pressable>
        </Link>
      </ScrollView>
    </AppShell>
  );
}

function MerchantDashboard() {
  const { session, products } = useMarketplace();
  const storeProducts = products.filter(
    (product) => product.sellerName === session?.businessName,
  );

  return (
    <AppShell roles={['merchant']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-7 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <RoleEyebrow role="merchant" />
        <View className="flex-row items-start justify-between">
          <View className="flex-1">
            <Text className="text-[26px] font-bold leading-8 text-white">
              Bom dia, {session?.name}.
            </Text>
            <Text className="mt-1 text-xs text-muted">
              Gerencie sua vitrine e divulgue novidades.
            </Text>
          </View>
          <View className="h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-card">
            <Icon name="store" size={20} color="#FF9D4C" />
          </View>
        </View>

        <Link href="/products/new" asChild>
          <Pressable className="mt-5 flex-row items-center justify-between rounded-2xl bg-accent px-4 py-4">
            <View className="flex-row items-center">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                <Icon name="plus" size={21} color="#fff" />
              </View>
              <View className="ml-3">
                <Text className="text-sm font-bold text-white">
                  Divulgue um produto
                </Text>
                <Text className="mt-0.5 text-[10px] text-orange-100">
                  Apresente sua próxima novidade
                </Text>
              </View>
            </View>
            <Icon name="arrow-right" size={17} color="#fff" />
          </Pressable>
        </Link>

        <View className="mt-6 rounded-[22px] border border-white/[0.08] bg-card p-4">
          <Text className="text-[10px] font-semibold tracking-wider text-muted">
            PRODUTOS NA SUA VITRINE
          </Text>
          <View className="mt-2 flex-row items-baseline">
            <Text className="text-[30px] font-extrabold tracking-tight text-white">
              {storeProducts.length}
            </Text>
            <Text className="ml-2 text-xs text-stone-300">
              {storeProducts.length === 1 ? 'produto publicado' : 'produtos publicados'}
            </Text>
          </View>
          <Text className="mt-1 text-[10px] text-muted">
            Os produtos da sua loja aparecem no catálogo Bellavo.
          </Text>
        </View>

        <View className="mt-7 mb-3 flex-row items-center justify-between">
          <View>
            <Text className="text-base font-bold text-white">Produtos publicados</Text>
            <Text className="mt-1 text-[10px] text-muted">
              Produtos que você publicou
            </Text>
          </View>
          <Link href="/catalog">
            <Text className="text-[10px] font-bold text-orange-300">Ver catálogo</Text>
          </Link>
        </View>

        {storeProducts.length > 0 ? (
          <View className="gap-4">
            {storeProducts.slice(0, 2).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showAddButton={false}
              />
            ))}
          </View>
        ) : (
          <EmptyMessage text="Seus produtos publicados aparecerão aqui." />
        )}
      </ScrollView>
    </AppShell>
  );
}

function CourierDashboard() {
  const {
    session,
    deliveries,
    isAvailableForDeliveries,
    acceptDelivery,
    toggleCourierAvailability,
  } = useMarketplace();
  const activeDelivery = deliveries.find(
    (delivery) => delivery.status === 'accepted',
  );
  const openDeliveries = deliveries.filter(
    (delivery) => delivery.status === 'available',
  );
  const canAcceptDelivery = isAvailableForDeliveries && !activeDelivery;
  return (
    <AppShell roles={['courier']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-7 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <RoleEyebrow role="courier" />
        <View className="flex-row items-start justify-between">
          <View className="flex-1">
            <Text className="text-[26px] font-bold leading-8 text-white">
              Olá, {session?.name}.
            </Text>
            <Text className="mt-1 text-xs text-muted">
              Cada entrega movimenta o seu bairro.
            </Text>
          </View>
          <View className="h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-card">
            <Icon name="truck" size={20} color="#FF9D4C" />
          </View>
        </View>

        <Pressable
          accessibilityRole="switch"
          accessibilityState={{ checked: isAvailableForDeliveries }}
          onPress={toggleCourierAvailability}
          className="mt-4 flex-row items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
        >
          <View className="flex-row items-center">
            <View
              className={`mr-3 h-2.5 w-2.5 rounded-full ${
                isAvailableForDeliveries ? 'bg-emerald-400' : 'bg-stone-500'
              }`}
            />
            <View>
              <Text className="text-xs font-bold text-white">
                {isAvailableForDeliveries ? 'Disponível para entregas' : 'Em pausa'}
              </Text>
              <Text className="mt-0.5 text-[10px] text-muted">
                Toque para alterar sua disponibilidade
              </Text>
            </View>
          </View>
          <Icon
            name="chevron-down"
            size={17}
            color={isAvailableForDeliveries ? '#78D99A' : '#939087'}
          />
        </Pressable>

        {activeDelivery ? (
          <>
            <View className="mb-3 mt-7">
              <Text className="text-base font-bold text-white">Sua próxima entrega</Text>
              <Text className="mt-1 text-[10px] text-muted">
                Entrega em andamento
              </Text>
            </View>
            <DeliveryCard
              delivery={activeDelivery}
            />
            <Link href="/deliveries" asChild>
              <Pressable className="mt-2 flex-row items-center justify-center gap-2 rounded-xl border border-white/[0.08] py-3">
                <Text className="text-xs font-bold text-orange-200">
                  Acompanhar entrega
                </Text>
                <Icon name="arrow-right" size={15} color="#FFB273" />
              </Pressable>
            </Link>
          </>
        ) : null}

        <View className="mb-3 mt-7 flex-row items-center justify-between">
          <View>
            <Text className="text-base font-bold text-white">
              Perto de você
            </Text>
            <Text className="mt-1 text-[10px] text-muted">
              {openDeliveries.length === 0
                ? 'Novas oportunidades aparecerão aqui'
                : `${openDeliveries.length} oportunidades disponíveis`}
            </Text>
          </View>
          <Link href="/deliveries">
            <Text className="text-[10px] font-bold text-orange-300">
              Ver todas
            </Text>
          </Link>
        </View>

        {canAcceptDelivery && openDeliveries.length > 0 ? (
          <View className="gap-3">
            {openDeliveries.slice(0, 2).map((delivery) => (
              <DeliveryCard
                key={delivery.id}
                delivery={delivery}
                actionLabel="Aceitar entrega"
                onAction={() => acceptDelivery(delivery.id)}
              />
            ))}
          </View>
        ) : (
          <EmptyMessage
            text={
              activeDelivery
                ? 'Conclua sua entrega em andamento antes de aceitar outra.'
                : isAvailableForDeliveries
                  ? 'Novas oportunidades aparecerão aqui quando estiverem disponíveis.'
                  : 'Volte a ficar disponível para encontrar novas entregas.'
            }
          />
        )}
      </ScrollView>
    </AppShell>
  );
}

function RoleEyebrow({ role }: { role: UserRole }) {
  const label =
    role === 'merchant' ? 'PAINEL DO LOJISTA' : 'CENTRAL DE ENTREGAS';

  return (
    <View className="mb-2 flex-row items-center gap-1.5">
      <Icon
        name={role === 'merchant' ? 'store' : 'map-pin'}
        size={12}
        color="#FF9D4C"
      />
      <Text className="text-[9px] font-bold tracking-[1.6px] text-orange-300">
        {label}
      </Text>
    </View>
  );
}

function EmptyMessage({ text }: { text: string }) {
  return (
    <View className="items-center rounded-2xl border border-white/[0.08] bg-card px-5 py-8">
      <Icon name="package" size={25} color="#89847B" />
      <Text className="mt-3 text-center text-xs leading-[18px] text-stone-300">
        {text}
      </Text>
    </View>
  );
}
