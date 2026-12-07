import { Link, Redirect } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { DeliveryCard } from '../components/delivery-card';
import { Icon } from '../components/icon';
import { ProductCard } from '../components/product-card';
import { useMarketplace } from '../context/marketplace-context';
import { formatCurrency } from '../types/marketplace';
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

        <View className="mx-5 mb-6 overflow-hidden rounded-[24px] border border-orange-400/10 bg-[#21170F] p-5">
          <View
            accessible={false}
            className="pointer-events-none absolute -right-4 -top-8 h-36 w-36 rounded-full border border-orange-300/10"
          />
          <View className="flex-row items-center gap-1.5">
            <Icon name="sparkles" size={14} color="#FFC283" />
            <Text className="text-[9px] font-bold tracking-[1.6px] text-orange-200">
              GENTE DAQUI, PRODUTOS ÚNICOS
            </Text>
          </View>
          <Text className="mt-3 max-w-[255px] text-[22px] font-bold leading-[28px] tracking-tight text-white">
            Mais perto de quem faz.
          </Text>
          <Text className="mt-1.5 max-w-[230px] text-xs leading-[18px] text-stone-300">
            Encontre boas histórias e descubra o comércio do seu bairro.
          </Text>
          <View className="mt-5 flex-row items-center gap-2">
            <Link href="/catalog" className="rounded-full bg-accent px-4 py-2.5">
              <Text className="text-xs font-bold text-white">Explorar lojas</Text>
            </Link>
            <Text className="text-[10px] text-stone-400">Curadoria local</Text>
          </View>
          <View
            accessible={false}
            className="pointer-events-none absolute -bottom-1 right-5 h-20 w-20 items-center justify-center rounded-full border border-orange-300/10"
          >
            <Icon name="store" size={33} color="#E79A53" />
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
              Sua loja está pronta para crescer.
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

        <View className="mt-6 flex-row items-center justify-between">
          <Text className="text-base font-bold text-white">Visão geral</Text>
          <Text className="text-[10px] text-muted">ESTE MÊS</Text>
        </View>

        <View className="mt-3 flex-row gap-2.5">
          <MetricCard
            icon="package"
            label="Produtos ativos"
            value={`${storeProducts.length}`}
            detail="no seu catálogo"
          />
          <MetricCard
            icon="delivery"
            label="Pedidos"
            value="08"
            detail="2 aguardando"
          />
          <MetricCard
            icon="dollar"
            label="Vendas"
            value="R$ 2,4k"
            detail="demonstração"
          />
        </View>

        <View className="mt-6 rounded-[22px] border border-white/[0.08] bg-card p-4">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-bold text-white">
                Desempenho da loja
              </Text>
              <Text className="mt-1 text-[10px] text-muted">
                Visualizações nos últimos 7 dias
              </Text>
            </View>
            <View className="flex-row items-center gap-1 rounded-full bg-emerald-400/[0.10] px-2 py-1">
              <Icon name="arrow-right" size={11} color="#7CDAA1" />
              <Text className="text-[9px] font-bold text-emerald-200">18%</Text>
            </View>
          </View>
          <View className="mt-5 h-[105px] flex-row items-end justify-around">
            {[36, 55, 42, 75, 58, 88, 100].map((height, index) => (
              <View key={index} className="h-full flex-1 justify-end px-1.5">
                <View
                  className={`w-full rounded-t-md ${
                    index === 6 ? 'bg-accent' : 'bg-orange-400/25'
                  }`}
                  style={{ height: `${height}%` }}
                />
              </View>
            ))}
          </View>
          <View className="mt-2 flex-row justify-around">
            {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((day) => (
              <Text
                key={day}
                className="flex-1 text-center text-[8px] text-muted"
              >
                {day}
              </Text>
            ))}
          </View>
        </View>

        <View className="mt-7 mb-3 flex-row items-center justify-between">
          <View>
            <Text className="text-base font-bold text-white">Seu catálogo</Text>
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
  const earnings = deliveries
    .filter((delivery) => delivery.status === 'delivered')
    .reduce((total, delivery) => total + delivery.fee, 0);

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

        <View className="mt-5 rounded-[22px] border border-white/[0.08] bg-card p-4">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-[10px] font-semibold tracking-wider text-muted">
                GANHOS NA DEMONSTRAÇÃO
              </Text>
              <Text className="mt-1 text-[27px] font-bold tracking-tight text-white">
                {formatCurrency(earnings)}
              </Text>
            </View>
            <View className="h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/[0.1]">
              <Icon name="dollar" size={21} color="#81D6A5" />
            </View>
          </View>
          <View className="mt-4 border-t border-white/[0.07] pt-3">
            <Text className="text-[10px] leading-4 text-muted">
              Os valores exibidos são ilustrativos; os ganhos reais serão
              calculados pelo sistema de entregas.
            </Text>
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
              {openDeliveries.length} oportunidades para conhecer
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
                  ? 'Novas entregas aparecerão aqui em breve.'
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

function MetricCard({
  icon,
  label,
  value,
  detail,
}: {
  icon: 'package' | 'delivery' | 'dollar';
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <View className="min-h-[108px] flex-1 rounded-2xl border border-white/[0.08] bg-card p-3">
      <Icon name={icon} size={16} color="#FFA85D" />
      <Text numberOfLines={1} className="mt-3 text-[9px] font-medium text-muted">
        {label}
      </Text>
      <Text numberOfLines={1} className="mt-0.5 text-[17px] font-extrabold text-white">
        {value}
      </Text>
      <Text numberOfLines={1} className="mt-0.5 text-[8px] text-muted">
        {detail}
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
