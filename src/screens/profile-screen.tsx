import { Redirect, router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { Icon } from '../components/icon';
import { useMarketplace } from '../context/marketplace-context';
import { roleDefinitions } from '../types/marketplace';

export default function ProfileScreen() {
  const { session, signOut } = useMarketplace();

  if (!session) return <Redirect href="/login" />;

  const role = roleDefinitions.find((definition) => definition.id === session.role);

  function switchDemoProfile() {
    signOut();
    router.replace('/select-role');
  }

  function endDemoSession() {
    signOut();
    router.replace('/login');
  }

  return (
    <AppShell>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-5 pb-8 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-2 text-[10px] font-bold tracking-[1.8px] text-orange-300">
          SUA CONTA
        </Text>
        <Text className="text-[26px] font-bold tracking-tight text-white">
          Perfil
        </Text>

        <View className="mt-5 overflow-hidden rounded-[24px] border border-white/[0.08] bg-card p-5">
          <View className="absolute -right-4 -top-5 h-24 w-24 rounded-full border border-orange-400/[0.08]" />
          <View className="flex-row items-center">
            <View className="h-14 w-14 items-center justify-center rounded-full border border-orange-300/20 bg-orange-400/[0.12]">
              <Icon name="user" size={23} color="#FFB273" />
            </View>
            <View className="ml-3 flex-1">
              <Text className="text-base font-bold text-white">{session.name}</Text>
              <Text className="mt-1 text-[10px] text-muted">
                Conta de demonstração
              </Text>
            </View>
          </View>
          <View className="mt-5 h-px bg-white/[0.08]" />
          <View className="mt-4 flex-row items-center justify-between">
            <View>
              <Text className="text-[9px] font-semibold tracking-wider text-muted">
                PERFIL ATIVO
              </Text>
              <Text className="mt-1 text-sm font-bold text-white">
                {role?.shortTitle}
              </Text>
            </View>
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05]">
              <Icon name={role?.icon ?? 'user'} size={19} color="#FFA85D" />
            </View>
          </View>
        </View>

        <Text className="mb-2 mt-7 text-[10px] font-bold tracking-[1.8px] text-muted">
          PERSONALIZE
        </Text>
        <View className="overflow-hidden rounded-[20px] border border-white/[0.08] bg-card">
          <ProfileAction
            icon="settings"
            title="Trocar tipo de perfil"
            description="Experimente outra área da Bellavo"
            onPress={switchDemoProfile}
          />
          <View className="ml-14 h-px bg-white/[0.06]" />
          <ProfileAction
            icon="shield-check"
            title="Segurança e conta"
            description="As opções ficarão disponíveis após configurar o login"
            disabled
          />
        </View>

        <View className="mt-5 flex-row items-start rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5">
          <Icon name="shield-check" size={16} color="#9B978E" />
          <Text className="ml-2.5 flex-1 text-[10px] leading-4 text-muted">
            Esta prévia não usa autenticação Google e não envia dados pessoais.
            Perfis comerciais serão confirmados pela Bellavo.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={endDemoSession}
          className="mt-5 h-12 flex-row items-center justify-center gap-2 rounded-xl border border-white/[0.08] active:bg-white/[0.04]"
        >
          <Icon name="close" size={15} color="#D6A9A1" />
          <Text className="text-xs font-semibold text-red-200">
            Encerrar sessão de demonstração
          </Text>
        </Pressable>
      </ScrollView>
    </AppShell>
  );
}

function ProfileAction({
  icon,
  title,
  description,
  onPress,
  disabled = false,
}: {
  icon: 'settings' | 'shield-check';
  title: string;
  description: string;
  onPress?: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole={disabled ? undefined : 'button'}
      accessibilityState={{ disabled }}
      onPress={onPress}
      disabled={disabled}
      className="flex-row items-center px-4 py-4"
    >
      <View className="h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05]">
        <Icon name={icon} size={17} color="#D7D1C6" />
      </View>
      <View className="ml-3 flex-1">
        <Text className="text-xs font-semibold text-white">{title}</Text>
        <Text className="mt-1 text-[9px] leading-[14px] text-muted">
          {description}
        </Text>
      </View>
      {!disabled ? <Icon name="arrow-right" size={15} color="#7C7972" /> : null}
    </Pressable>
  );
}
