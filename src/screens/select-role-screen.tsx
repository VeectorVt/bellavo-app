import { Link, Redirect, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '../components/icon';
import { useMarketplace } from '../context/marketplace-context';
import { roleDefinitions, type UserRole } from '../types/marketplace';

export default function SelectRoleScreen() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const { session, completeDemoSignIn } = useMarketplace();

  if (session) return <Redirect href="/dashboard" />;

  function continueToDemo() {
    completeDemoSignIn(selectedRole);
    router.replace('/dashboard');
  }

  return (
    <SafeAreaView className="flex-1 bg-ink">
      <ScrollView
        className="flex-1"
        contentContainerClassName="w-full max-w-xl self-center px-5 pb-8 pt-3"
        showsVerticalScrollIndicator={false}
      >
        <Link href="/login" asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voltar para o login"
            className="mb-6 h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]"
          >
            <Icon name="arrow-left" size={19} color="#F6F4F0" />
          </Pressable>
        </Link>

        <Text className="mb-2 text-[10px] font-bold tracking-[2px] text-orange-300">
          UM APP, TRÊS JEITOS DE PARTICIPAR
        </Text>
        <Text className="text-[29px] font-bold leading-9 tracking-tight text-white">
          Como você quer usar a Bellavo?
        </Text>
        <Text className="mb-6 mt-2 text-sm leading-5 text-muted">
          Selecione um perfil para personalizar sua prévia.
        </Text>

        <View className="gap-3">
          {roleDefinitions.map((role) => {
            const selected = role.id === selectedRole;

            return (
              <Pressable
                key={role.id}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                onPress={() => setSelectedRole(role.id)}
                className={`rounded-[22px] border p-4 ${
                  selected
                    ? 'border-accent/70 bg-orange-400/[0.07]'
                    : 'border-white/[0.08] bg-card'
                }`}
              >
                <View className="flex-row items-start">
                  <View
                    className={`mr-3 h-11 w-11 items-center justify-center rounded-2xl ${
                      selected ? 'bg-accent' : 'bg-white/[0.06]'
                    }`}
                  >
                    <Icon
                      name={role.icon}
                      size={20}
                      color={selected ? '#fff' : '#CBC7BE'}
                    />
                  </View>
                  <View className="flex-1 pr-1">
                    <Text className="text-base font-bold text-white">
                      {role.title}
                    </Text>
                    <Text className="mt-1 text-xs leading-[18px] text-muted">
                      {role.description}
                    </Text>
                  </View>
                  <View
                    className={`mt-1 h-5 w-5 items-center justify-center rounded-full border ${
                      selected
                        ? 'border-accent bg-accent'
                        : 'border-stone-600 bg-transparent'
                    }`}
                  >
                    {selected ? <Icon name="check" size={12} color="#fff" /> : null}
                  </View>
                </View>

                <View className="ml-14 mt-3 flex-row flex-wrap gap-2">
                  {role.benefits.map((benefit) => (
                    <View
                      key={benefit}
                      className="flex-row items-center gap-1 rounded-full bg-white/[0.05] px-2.5 py-1"
                    >
                      <Icon name="check" size={11} color="#A8A49B" />
                      <Text className="text-[9px] font-medium text-stone-300">
                        {benefit}
                      </Text>
                    </View>
                  ))}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View className="mt-5 flex-row items-start rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
          <Icon name="shield-check" size={16} color="#9B978E" />
          <Text className="ml-2.5 flex-1 text-[10px] leading-4 text-muted">
            Modo de demonstração. No produto final, o perfil comercial será
            confirmado pela equipe Bellavo.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={continueToDemo}
          className="mt-4 h-14 flex-row items-center justify-center gap-2 rounded-2xl bg-accent active:opacity-80"
        >
          <Text className="text-sm font-bold text-white">
            Continuar como{' '}
            {roleDefinitions.find((role) => role.id === selectedRole)?.shortTitle}
          </Text>
          <Icon name="arrow-right" size={17} color="#fff" />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
