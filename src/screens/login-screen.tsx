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
import { getGoogleClientId, getGoogleRedirectUri, googleDiscovery } from '../auth/google-auth';
import { useMarketplace } from '../context/marketplace-context';

WebBrowser.maybeCompleteAuthSession();

const shopImage =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85';

export default function LoginScreen() {
  const [notice, setNotice] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);
  const { session, signInWithGoogle } = useMarketplace();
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
    <SafeAreaView className="flex-1 bg-ink">
      <ScrollView
        className="flex-1"
        contentContainerClassName="w-full max-w-xl flex-grow self-center px-5 pb-8 pt-2"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-5 flex-row items-center justify-between px-1">
          <Text className="text-[30px] font-black italic leading-9 tracking-[-1.8px] text-white">
            bellavo<Text className="text-accent">.</Text>
          </Text>
          <View className="flex-row items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2">
            <Icon name="map-pin" size={12} color="#FFB273" />
            <Text className="text-[9px] font-semibold tracking-wider text-stone-200">
              SÃO PAULO, SP
            </Text>
          </View>
        </View>

        <View className="h-[340px] overflow-hidden rounded-[30px] border border-white/10 bg-card">
          <Image
            accessibilityLabel="Interior acolhedor de uma loja local"
            source={{ uri: shopImage }}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={350}
            style={{ width: '100%', height: '100%' }}
          />
          <View className="absolute inset-0 bg-black/35" />
          <View className="absolute left-4 top-4 flex-row items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-2">
            <View className="h-1.5 w-1.5 rounded-full bg-orange-300" />
            <Text className="text-[9px] font-bold tracking-[1.4px] text-white">
              ESCOLHAS COM IDENTIDADE
            </Text>
          </View>
          <View className="absolute bottom-0 left-0 right-0 p-5">
            <View className="mb-3 h-9 w-9 items-center justify-center rounded-full bg-accent">
              <Icon name="sparkles" size={18} color="#fff" />
            </View>
            <Text className="max-w-[300px] text-[30px] font-bold leading-[36px] tracking-[-0.8px] text-white">
              O melhor do seu bairro,{' '}
              <Text className="text-orange-200">mais perto.</Text>
            </Text>
            <Text className="mt-2 text-xs leading-[18px] text-white/85">
              Descubra lojas independentes e produtos feitos por gente daqui.
            </Text>
          </View>
        </View>

        <View className="mt-6">
          <Text className="text-[22px] font-bold tracking-tight text-white">
            Entre e sinta-se em casa.
          </Text>
          <Text className="mt-1.5 text-xs leading-[18px] text-muted">
            Salve seus achados e acompanhe tudo em um só lugar.
          </Text>

          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: isSigningIn || !request }}
            disabled={isSigningIn}
            onPress={handleGoogleSignIn}
            className="mt-5 h-14 flex-row items-center justify-center gap-3 rounded-2xl bg-white active:opacity-80"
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
          </Pressable>

          {notice ? (
            <View
              accessibilityRole="alert"
              className="mt-3 flex-row items-start rounded-xl border border-orange-400/20 bg-orange-400/[0.08] px-3.5 py-3"
            >
              <Icon name="shield-check" size={17} color="#FFB273" />
              <Text className="ml-2.5 flex-1 text-xs leading-[18px] text-orange-100">
                {notice}
              </Text>
            </View>
          ) : null}

          <View className="my-4 flex-row items-center gap-3">
            <View className="h-px flex-1 bg-white/10" />
            <Text className="text-[9px] font-medium tracking-[1.4px] text-muted">
              OU
            </Text>
            <View className="h-px flex-1 bg-white/10" />
          </View>

          <Link href="/select-role" asChild>
            <Pressable className="h-14 flex-row items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] active:bg-white/[0.08]">
              <Text className="text-sm font-bold text-white">
                Explorar sem entrar
              </Text>
              <Icon name="arrow-right" size={17} color="#F6F4F0" />
            </Pressable>
          </Link>

          <View className="mt-4 flex-row items-center justify-center gap-2">
            <Icon name="shield-check" size={13} color="#85817A" />
            <Text className="text-center text-[10px] text-muted">
              Você pode conhecer a Bellavo sem criar uma conta.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
