import { Image } from 'expo-image';
import { Redirect, router } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';
import { Icon, type IconName } from '../components/icon';
import {
  AnimatedToggleKnob,
  FadeInView,
  ScalePressable,
} from '../components/motion';
import { AmbientGlow } from '../components/surface-glow';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';
import { roleDefinitions } from '../types/marketplace';

export default function ProfileScreen() {
  const { session, signOut } = useMarketplace();
  const { theme, toggleTheme } = useAppTheme();
  const dark = theme === 'dark';

  if (!session) return <Redirect href="/login" />;

  const role = roleDefinitions.find((definition) => definition.id === session.role);

  function switchProfile() {
    router.replace('/select-role');
  }

  function endSession() {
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
        <FadeInView delay={0} offsetY={10}>
          <Text
            className={`mb-2 text-[10px] font-bold tracking-[1.8px] ${
              dark ? 'text-orange-300' : 'text-[#E05800]'
            }`}
          >
            SEU PERFIL
          </Text>
          <Text
            className={`text-[26px] font-bold tracking-tight ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            Perfil
          </Text>
        </FadeInView>

        <FadeInView delay={70} offsetY={14}>
          <View
            className={`relative mt-5 overflow-hidden rounded-[24px] border p-5 ${
              dark
                ? 'border-white/[0.08] bg-card'
                : 'border-[#E9E6DF] bg-white'
            }`}
            style={
              dark
                ? undefined
                : {
                    shadowColor: '#000',
                    shadowOpacity: 0.05,
                    shadowRadius: 12,
                    shadowOffset: { width: 0, height: 4 },
                    elevation: 3,
                  }
            }
          >
            <AmbientGlow
              color="#FF6A00"
              opacity={dark ? 0.14 : 0.08}
              cx="88%"
              cy="15%"
              r="55%"
            />
            <View
              className={`absolute -right-4 -top-5 h-24 w-24 rounded-full border ${
                dark ? 'border-orange-400/[0.12]' : 'border-orange-300/35'
              }`}
            />
            <View className="flex-row items-center">
              <View
                className={`h-14 w-14 items-center justify-center overflow-hidden rounded-full border ${
                  dark
                    ? 'border-orange-300/25 bg-orange-400/[0.12]'
                    : 'border-orange-200 bg-orange-50'
                }`}
              >
                {session.avatarUrl ? (
                  <Image
                    source={{ uri: session.avatarUrl }}
                    contentFit="cover"
                    style={{ width: '100%', height: '100%' }}
                  />
                ) : (
                  <Icon
                    name="user"
                    size={23}
                    color={dark ? '#FFB273' : '#E05800'}
                  />
                )}
              </View>
              <View className="ml-3 flex-1">
                <Text
                  className={`text-base font-bold ${
                    dark ? 'text-white' : 'text-[#242424]'
                  }`}
                >
                  {session.name}
                </Text>
                <Text
                  className={`mt-1 text-[10px] ${
                    dark ? 'text-muted' : 'text-[#777777]'
                  }`}
                >
                  {session.email ?? 'Acesso sem conta'}
                </Text>
              </View>
            </View>
            <View
              className={`mt-5 h-px ${
                dark ? 'bg-white/[0.08]' : 'bg-[#EFEDE8]'
              }`}
            />
            <View className="mt-4 flex-row items-center justify-between">
              <View>
                <Text
                  className={`text-[9px] font-semibold tracking-wider ${
                    dark ? 'text-muted' : 'text-[#777777]'
                  }`}
                >
                  PERFIL ATIVO
                </Text>
                <Text
                  className={`mt-1 text-sm font-bold ${
                    dark ? 'text-white' : 'text-[#242424]'
                  }`}
                >
                  {role?.shortTitle}
                </Text>
              </View>
              <View
                className={`h-10 w-10 items-center justify-center rounded-xl ${
                  dark ? 'bg-white/[0.06]' : 'bg-orange-50'
                }`}
              >
                <Icon
                  name={role?.icon ?? 'user'}
                  size={19}
                  color={dark ? '#FFA85D' : '#E05800'}
                />
              </View>
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={140} offsetY={12}>
          <Text
            className={`mb-2 mt-7 text-[10px] font-bold tracking-[1.8px] ${
              dark ? 'text-muted' : 'text-[#777777]'
            }`}
          >
            PREFERÊNCIAS
          </Text>
          <View
            className={`overflow-hidden rounded-[20px] border ${
              dark
                ? 'border-white/[0.08] bg-card'
                : 'border-[#E9E6DF] bg-white'
            }`}
            style={
              dark
                ? undefined
                : {
                    shadowColor: '#000',
                    shadowOpacity: 0.04,
                    shadowRadius: 8,
                    shadowOffset: { width: 0, height: 2 },
                    elevation: 2,
                  }
            }
          >
            <ProfileAction
              icon="settings"
              title="Trocar tipo de perfil"
              description="Acesse as áreas disponíveis na Bellavo"
              onPress={switchProfile}
              dark={dark}
            />
            <View
              className={`mx-4 h-px ${
                dark ? 'bg-white/[0.06]' : 'bg-[#EFEDE8]'
              }`}
            />
            <ProfileAction
              icon={dark ? 'moon' : 'sun'}
              title="Aparência"
              description={dark ? 'Tema escuro ativo' : 'Tema claro ativo'}
              onPress={toggleTheme}
              dark={dark}
              rightElement={
                <AnimatedToggleKnob
                  active={dark}
                  activeColor="#FF6A00"
                  inactiveColor="#F59E0B"
                  trackActiveBg="rgba(255,106,0,0.22)"
                  trackInactiveBg="rgba(245,158,11,0.2)"
                />
              }
            />
          </View>
        </FadeInView>

        <FadeInView delay={200} offsetY={12}>
          <View
            className={`mt-5 flex-row items-start rounded-xl border p-3.5 ${
              dark
                ? 'border-white/[0.06] bg-white/[0.03]'
                : 'border-[#E9E6DF] bg-white'
            }`}
          >
            <Icon
              name="shield-check"
              size={16}
              color={dark ? '#9B978E' : '#777777'}
            />
            <Text
              className={`ml-2.5 flex-1 text-[10px] leading-4 ${
                dark ? 'text-muted' : 'text-[#666666]'
              }`}
            >
              {session.authProvider === 'google'
                ? 'Sua conta Google está conectada.'
                : 'Acesso sem conta Google.'}
            </Text>
          </View>

          <ScalePressable
            scaleTo={0.97}
            accessibilityRole="button"
            onPress={endSession}
            className={`mt-5 h-12 flex-row items-center justify-center gap-2 rounded-xl border ${
              dark
                ? 'border-white/[0.08] bg-transparent'
                : 'border-[#E9E6DF] bg-white'
            }`}
          >
            <Icon
              name="close"
              size={15}
              color={dark ? '#D6A9A1' : '#B42318'}
            />
            <Text
              className={`text-xs font-semibold ${
                dark ? 'text-red-200' : 'text-[#B42318]'
              }`}
            >
              {session.authProvider === 'google'
                ? 'Sair da conta'
                : 'Sair do perfil'}
            </Text>
          </ScalePressable>
        </FadeInView>
      </ScrollView>
    </AppShell>
  );
}

function ProfileAction({
  icon,
  title,
  description,
  onPress,
  dark,
  rightElement,
}: {
  icon: IconName;
  title: string;
  description: string;
  onPress?: () => void;
  dark: boolean;
  rightElement?: ReactNode;
}) {
  return (
    <ScalePressable
      scaleTo={0.985}
      accessibilityRole="button"
      onPress={onPress}
      className="flex-row items-center px-4 py-4"
    >
      <View
        className={`h-9 w-9 items-center justify-center rounded-xl ${
          dark ? 'bg-white/[0.06]' : 'bg-[#F3F1EC]'
        }`}
      >
        <Icon
          name={icon}
          size={17}
          color={dark ? '#D7D1C6' : '#444444'}
        />
      </View>
      <View className="ml-3 flex-1">
        <Text
          className={`text-xs font-semibold ${
            dark ? 'text-white' : 'text-[#242424]'
          }`}
        >
          {title}
        </Text>
        <Text
          className={`mt-1 text-[9px] leading-[14px] ${
            dark ? 'text-muted' : 'text-[#777777]'
          }`}
        >
          {description}
        </Text>
      </View>
      {rightElement ?? (
        <Icon
          name="arrow-right"
          size={15}
          color={dark ? '#7C7972' : '#888888'}
        />
      )}
    </ScalePressable>
  );
}
