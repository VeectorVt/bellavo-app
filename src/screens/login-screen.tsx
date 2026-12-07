import { Link, Redirect } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '../components/icon';
import { useMarketplace } from '../context/marketplace-context';

export default function LoginScreen() {
  const [googleNotice, setGoogleNotice] = useState(false);
  const { session } = useMarketplace();

  if (session) return <Redirect href="/dashboard" />;

  return (
    <SafeAreaView className="flex-1 bg-ink">
      <ScrollView
        className="flex-1"
        contentContainerClassName="w-full max-w-xl flex-grow self-center justify-center px-6 pb-8 pt-5"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-12 flex-row items-center justify-between">
          <Text className="text-[30px] font-black italic leading-9 tracking-[-1.8px] text-white">
            bellavo<Text className="text-accent">.</Text>
          </Text>
          <View className="flex-row items-center gap-1.5 rounded-full border border-orange-400/20 bg-orange-400/[0.08] px-3 py-1.5">
            <View className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            <Text className="text-[9px] font-semibold tracking-wider text-orange-200">
              PRÉVIA DO APP
            </Text>
          </View>
        </View>

        <View className="mb-8 h-[210px] overflow-hidden rounded-[30px] border border-white/[0.08] bg-card p-6">
          <View className="absolute -right-7 -top-8 h-40 w-40 rounded-full border border-orange-400/[0.12]" />
          <View className="absolute -right-1 top-0 h-28 w-28 rounded-full border border-orange-400/10" />
          <View className="mb-5 h-11 w-11 items-center justify-center rounded-2xl bg-accent">
            <Icon name="sparkles" size={22} color="#fff" />
          </View>
          <Text className="max-w-[260px] text-[29px] font-bold leading-[36px] tracking-[-1px] text-white">
            Seu bairro tem muito para{' '}
            <Text className="text-orange-300">descobrir.</Text>
          </Text>
          <Text className="mt-2 text-xs text-stone-400">
            Compras, lojas locais e entregas em um só lugar.
          </Text>
        </View>

        <Text className="text-2xl font-bold tracking-tight text-white">
          Chegue mais perto.
        </Text>
        <Text className="mt-2 max-w-[330px] text-sm leading-5 text-muted">
          Escolha como quer usar a Bellavo e descubra uma nova forma de se
          conectar com o comércio local.
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => setGoogleNotice(true)}
          className="mt-7 h-14 flex-row items-center justify-center gap-3 rounded-2xl bg-white active:opacity-80"
        >
          <View className="h-6 w-6 items-center justify-center rounded-full border border-black/10">
            <Text className="text-[15px] font-bold text-[#4285F4]">G</Text>
          </View>
          <Text className="text-sm font-bold text-[#161616]">
            Continuar com Google
          </Text>
        </Pressable>

        {googleNotice ? (
          <View
            accessibilityRole="alert"
            className="mt-3 flex-row items-start rounded-xl border border-orange-400/20 bg-orange-400/[0.08] px-3.5 py-3"
          >
            <Icon name="shield-check" size={17} color="#FFB273" />
            <Text className="ml-2.5 flex-1 text-xs leading-[18px] text-orange-100">
              A autenticação do Google será ativada quando as credenciais do
              provedor forem configuradas. Você já pode explorar a prévia.
            </Text>
          </View>
        ) : null}

        <Link href="/select-role" asChild>
          <Pressable className="mt-3 h-14 flex-row items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] active:bg-white/[0.08]">
            <Text className="text-sm font-bold text-white">
              Conhecer a demonstração
            </Text>
            <Icon name="arrow-right" size={17} color="#F6F4F0" />
          </Pressable>
        </Link>

        <View className="mt-9 flex-row items-center justify-center gap-2">
          <Icon name="shield-check" size={14} color="#72716C" />
          <Text className="text-center text-[10px] text-muted">
            Navegação demonstrativa · nenhum login real será realizado
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
