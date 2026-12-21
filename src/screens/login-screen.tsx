import * as AuthSession from 'expo-auth-session';
import { Image } from 'expo-image';
import { Link, Redirect, router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import { Icon } from '../components/icon';
import {
  BreathingFloat,
  FadeInView,
  LiveDot,
  ScalePressable,
} from '../components/motion';
import { AmbientGlow, PhotoScrim } from '../components/surface-glow';
import {
  getGoogleClientId,
  getGoogleRedirectUri,
  googleDiscovery,
} from '../auth/google-auth';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';

WebBrowser.maybeCompleteAuthSession();

const shopImage =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85';

export default function LoginScreen() {
  const [notice, setNotice] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);
  const { session, signInWithGoogle } = useMarketplace();
  const { theme } = useAppTheme();
  const dark = theme === 'dark';
  const googleClientId = getGoogleClientId();
  const redirectUri = getGoogleRedirectUri();
  const [request, , promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: googleClientId ?? 'google-oauth-not-configured',
      redirectUri,
      responseType: AuthSession.ResponseType.Code,
      scopes: ['openid', 'email', 'profile'],
      usePKCE: true,
      extraParams: { prompt: 'select_account' },
    },
    googleDiscovery,
  );

  if (session) return <Redirect href="/dashboard" />;

  async function handleGoogleSignIn() {
    setNotice('');

    if (!googleClientId) {
      setNotice(
        'O acesso com Google está quase pronto. Configure o ID OAuth desta plataforma no arquivo .env; a exploração livre continua disponível.',
      );
      return;
    }

    if (!request?.codeVerifier) {
      setNotice('Preparando a conexão segura. Tente novamente em instantes.');
      return;
    }

    setIsSigningIn(true);

    try {
      const result = await promptAsync();

      if (result.type === 'cancel' || result.type === 'dismiss') return;
      if (result.type === 'error') {
        throw new Error(
          result.error?.message ??
            result.params.error_description ??
            'Não foi possível concluir o acesso com Google.',
        );
      }
      if (result.type !== 'success') return;

      const token = await AuthSession.exchangeCodeAsync(
        {
          clientId: googleClientId,
          code: result.params.code,
          redirectUri,
          scopes: ['openid', 'email', 'profile'],
          extraParams: { code_verifier: request.codeVerifier },
        },
        googleDiscovery,
      );
      const profile = await AuthSession.fetchUserInfoAsync(
        token,
        googleDiscovery,
      );
      const email = typeof profile.email === 'string' ? profile.email : '';
      const subject = typeof profile.sub === 'string' ? profile.sub : '';

      if (!email || !subject || profile.email_verified !== true) {
        throw new Error('O Google não confirmou um e-mail verificado para esta conta.');
      }

      signInWithGoogle({
        subject,
        email,
        name:
          typeof profile.name === 'string' && profile.name.trim()
            ? profile.name
            : email.split('@')[0],
        avatarUrl:
          typeof profile.picture === 'string' ? profile.picture : undefined,
      });
      router.replace('/dashboard');
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : 'Não foi possível conectar à sua conta Google. Tente novamente.',
      );
    } finally {
      setIsSigningIn(false);
    }
  }

  return (
    <SafeAreaView className={`flex-1 ${dark ? 'bg-ink' : 'bg-[#F7F7F5]'}`}>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: -60,
          left: -40,
          right: -40,
          height: 260,
        }}
      >
        <AmbientGlow
          color="#FF6A00"
          opacity={dark ? 0.14 : 0.08}
          cx="30%"
          cy="45%"
          r="55%"
        />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerClassName="w-full max-w-xl flex-grow self-center px-5 pb-8 pt-2"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <FadeInView delay={0} offsetY={8} className="mb-5 flex-row items-center justify-between px-1">
          <Text
            className={`text-[30px] font-black italic leading-9 tracking-[-1.8px] ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            bellavo<Text className="text-accent">.</Text>
          </Text>
          <View
            className={`flex-row items-center gap-1.5 rounded-full border px-3 py-2 ${
              dark
                ? 'border-white/10 bg-white/[0.05]'
                : 'border-[#E8E5E0] bg-white'
            }`}
          >
            <Icon name="map-pin" size={12} color={dark ? '#FFB273' : '#FF6A00'} />
            <Text
              className={`text-[9px] font-semibold tracking-wider ${
                dark ? 'text-stone-200' : 'text-[#444444]'
              }`}
            >
              SÃO PAULO, SP
            </Text>
          </View>
        </FadeInView>

        <FadeInView
          delay={80}
          offsetY={16}
          className={`h-[340px] overflow-hidden rounded-[30px] border ${
            dark ? 'border-white/10 bg-card' : 'border-[#E5E2DC] bg-[#1A1A1A]'
          }`}
          style={{
            shadowColor: dark ? '#FF6A00' : '#000',
            shadowOpacity: dark ? 0.12 : 0.14,
            shadowRadius: 18,
            shadowOffset: { width: 0, height: 8 },
            elevation: 6,
          }}
        >
          <Image
            accessibilityLabel="Interior acolhedor de uma loja local"
            source={{ uri: shopImage }}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={450}
            style={{ width: '100%', height: '100%' }}
          />
          <PhotoScrim topOpacity={0.18} midOpacity={0.32} bottomOpacity={0.86} />
          <View className="absolute left-4 top-4 flex-row items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-2">
            <LiveDot color="#FFB273" size={6} />
            <Text className="text-[9px] font-bold tracking-[1.4px] text-white">
              ESCOLHAS COM IDENTIDADE
            </Text>
          </View>
          <View className="absolute bottom-0 left-0 right-0 p-5">
            <BreathingFloat
              distance={3}
              duration={2800}
              wrapperStyle={{ marginBottom: 12, alignSelf: 'flex-start' }}
            >
              <View
                className="h-9 w-9 items-center justify-center rounded-full bg-accent"
                style={{
                  shadowColor: '#FF6A00',
                  shadowOpacity: 0.55,
                  shadowRadius: 10,
                  shadowOffset: { width: 0, height: 3 },
                  elevation: 5,
                }}
              >
                <Icon name="sparkles" size={18} color="#fff" />
              </View>
            </BreathingFloat>
            <Text className="max-w-[300px] text-[30px] font-bold leading-[36px] tracking-[-0.8px] text-white">
              O melhor do seu bairro,{' '}
              <Text className="text-orange-200">mais perto.</Text>
            </Text>
            <Text className="mt-2 text-xs leading-[18px] text-white/85">
              Descubra lojas independentes e produtos feitos por gente daqui.
            </Text>
          </View>
        </FadeInView>

        <FadeInView delay={180} offsetY={16} className="mt-6">
          <Text
            className={`text-[22px] font-bold tracking-tight ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            Entre e sinta-se em casa.
          </Text>
          <Text
            className={`mt-1.5 text-xs leading-[18px] ${
              dark ? 'text-muted' : 'text-[#666666]'
            }`}
          >
            Salve seus achados e acompanhe tudo em um só lugar.
          </Text>

          <ScalePressable
            scaleTo={0.97}
            accessibilityRole="button"
            accessibilityState={{ disabled: isSigningIn || !request }}
            disabled={isSigningIn}
            onPress={handleGoogleSignIn}
            className={`mt-5 h-14 flex-row items-center justify-center gap-3 rounded-2xl border ${
              dark
                ? 'border-white/10 bg-white'
                : 'border-[#E5E2DC] bg-white'
            }`}
            style={{
              shadowColor: '#000',
              shadowOpacity: dark ? 0.2 : 0.06,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 3 },
              elevation: 3,
            }}
          >
            {isSigningIn ? (
              <ActivityIndicator color="#4285F4" />
            ) : (
              <View className="h-6 w-6 items-center justify-center rounded-full border border-black/10">
                <Text className="text-[15px] font-bold text-[#4285F4]">G</Text>
              </View>
            )}
            <Text className="text-sm font-bold text-[#161616]">
              {isSigningIn ? 'Conectando com Google...' : 'Continuar com Google'}
            </Text>
          </ScalePressable>

          <View className="mt-3 flex-row gap-2">
            {[
              { icon: 'store' as const, label: 'Lojas locais' },
              { icon: 'sparkles' as const, label: 'Busca com IA' },
              { icon: 'delivery' as const, label: 'Entrega rápida' },
            ].map((item) => (
              <View
                key={item.label}
                className={`flex-1 items-center rounded-2xl border px-2 py-3 ${
                  dark
                    ? 'border-white/[0.08] bg-white/[0.03]'
                    : 'border-[#E8E5E0] bg-white'
                }`}
              >
                <View
                  className="h-8 w-8 items-center justify-center rounded-xl"
                  style={{ backgroundColor: dark ? 'rgba(255,106,0,0.12)' : '#FFF3EA' }}
                >
                  <Icon
                    name={item.icon}
                    size={15}
                    color={dark ? '#FFB273' : '#E05800'}
                  />
                </View>
                <Text
                  numberOfLines={1}
                  className={`mt-2 text-[9px] font-bold ${
                    dark ? 'text-stone-300' : 'text-[#555555]'
                  }`}
                >
                  {item.label}
                </Text>
              </View>
            ))}
          </View>

          {notice ? (
            <FadeInView duration={260} offsetY={6}>
              <View
                accessibilityRole="alert"
                className={`mt-3 flex-row items-start rounded-xl border px-3.5 py-3 ${
                  dark
                    ? 'border-orange-400/20 bg-orange-400/[0.08]'
                    : 'border-orange-200 bg-orange-50'
                }`}
              >
                <Icon
                  name="shield-check"
                  size={17}
                  color={dark ? '#FFB273' : '#E05800'}
                />
                <Text
                  className={`ml-2.5 flex-1 text-xs leading-[18px] ${
                    dark ? 'text-orange-100' : 'text-[#8C3700]'
                  }`}
                >
                  {notice}
                </Text>
              </View>
            </FadeInView>
          ) : null}

          <View className="my-4 flex-row items-center gap-3">
            <View className={`h-px flex-1 ${dark ? 'bg-white/10' : 'bg-[#E5E2DC]'}`} />
            <Text className="text-[9px] font-medium tracking-[1.4px] text-muted">
              OU
            </Text>
            <View className={`h-px flex-1 ${dark ? 'bg-white/10' : 'bg-[#E5E2DC]'}`} />
          </View>

          <Link href="/select-role" asChild>
            <Pressable
              className={`h-14 flex-row items-center justify-center gap-2 rounded-2xl border active:scale-[0.98] ${
                dark
                  ? 'border-white/15 bg-white/[0.04] active:bg-white/[0.08]'
                  : 'border-[#DCD9D2] bg-white active:bg-[#F3F1EC]'
              }`}
            >
              <Text
                className={`text-sm font-bold ${
                  dark ? 'text-white' : 'text-[#242424]'
                }`}
              >
                Explorar sem entrar
              </Text>
              <Icon
                name="arrow-right"
                size={17}
                color={dark ? '#F6F4F0' : '#242424'}
              />
            </Pressable>
          </Link>

          <View className="mt-4 flex-row items-center justify-center gap-2">
            <Icon name="shield-check" size={13} color="#85817A" />
            <Text className="text-center text-[10px] text-muted">
              Você pode conhecer a Bellavo sem criar uma conta.
            </Text>
          </View>
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
}
