import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '../components/icon';
import {
  FadeInView,
  PopOnChange,
  ScalePressable,
} from '../components/motion';
import { AmbientGlow } from '../components/surface-glow';
import { useMarketplace } from '../context/marketplace-context';
import { useAppTheme } from '../context/theme-context';
import { roleDefinitions, type UserRole } from '../types/marketplace';

export default function SelectRoleScreen() {
  const { session, continueWithoutAccount, changeRole } = useMarketplace();
  const { theme } = useAppTheme();
  const dark = theme === 'dark';
  const [selectedRole, setSelectedRole] = useState<UserRole>(
    session?.role ?? 'customer',
  );

  function continueWithRole() {
    if (session) {
      changeRole(selectedRole);
    } else {
      continueWithoutAccount(selectedRole);
    }
    router.replace('/dashboard');
  }

  return (
    <SafeAreaView className={`flex-1 ${dark ? 'bg-ink' : 'bg-[#F7F7F5]'}`}>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: -80,
          right: -60,
          width: 280,
          height: 280,
        }}
      >
        <AmbientGlow color="#FF6A00" opacity={dark ? 0.14 : 0.08} />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerClassName="w-full max-w-xl self-center px-5 pb-8 pt-3"
        showsVerticalScrollIndicator={false}
      >
        <Link href={session ? '/profile' : '/login'} asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              session ? 'Voltar para o perfil' : 'Voltar para o login'
            }
            className={`mb-6 h-10 w-10 items-center justify-center rounded-full border active:scale-95 ${
              dark
                ? 'border-white/10 bg-white/[0.04]'
                : 'border-[#E8E5E0] bg-white'
            }`}
          >
            <Icon
              name="arrow-left"
              size={19}
              color={dark ? '#F6F4F0' : '#242424'}
            />
          </Pressable>
        </Link>

        <FadeInView delay={0} offsetY={10}>
          <Text
            className={`mb-2 text-[10px] font-bold tracking-[2px] ${
              dark ? 'text-orange-300' : 'text-[#E05800]'
            }`}
          >
            UM APP, TRÊS JEITOS DE PARTICIPAR
          </Text>
          <Text
            className={`text-[29px] font-bold leading-9 tracking-tight ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            Como você quer usar a Bellavo?
          </Text>
          <Text
            className={`mb-6 mt-2 text-sm leading-5 ${
              dark ? 'text-muted' : 'text-[#666666]'
            }`}
          >
            Escolha o perfil que combina com você. Você pode trocá-lo depois.
          </Text>
        </FadeInView>

        <View className="gap-3">
          {roleDefinitions.map((role, index) => {
            const selected = role.id === selectedRole;

            return (
              <FadeInView key={role.id} delay={80 + index * 70} offsetY={14}>
                <ScalePressable
                  scaleTo={0.97}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  onPress={() => setSelectedRole(role.id)}
                  className={`relative overflow-hidden rounded-[22px] border p-4 ${
                    selected
                      ? dark
                        ? 'border-accent/70 bg-orange-400/[0.08]'
                        : 'border-accent bg-orange-50/70'
                      : dark
                        ? 'border-white/[0.08] bg-card'
                        : 'border-[#E9E6DF] bg-white'
                  }`}
                  style={
                    selected
                      ? {
                          shadowColor: '#FF6A00',
                          shadowOpacity: dark ? 0.2 : 0.14,
                          shadowRadius: 12,
                          shadowOffset: { width: 0, height: 4 },
                          elevation: 3,
                        }
                      : dark
                        ? undefined
                        : {
                            shadowColor: '#000',
                            shadowOpacity: 0.04,
                            shadowRadius: 8,
                            shadowOffset: { width: 0, height: 2 },
                            elevation: 1,
                          }
                  }
                >
                  {selected ? (
                    <AmbientGlow
                      color="#FF6A00"
                      opacity={dark ? 0.14 : 0.08}
                      cx="15%"
                      cy="25%"
                      r="65%"
                    />
                  ) : null}

                  <View className="flex-row items-start">
                    <View
                      className={`mr-3 h-11 w-11 items-center justify-center rounded-2xl ${
                        selected
                          ? 'bg-accent'
                          : dark
                            ? 'bg-white/[0.06]'
                            : 'bg-[#F3F1EC]'
                      }`}
                    >
                      <Icon
                        name={role.icon}
                        size={20}
                        color={selected ? '#fff' : dark ? '#CBC7BE' : '#555555'}
                      />
                    </View>
                    <View className="flex-1 pr-1">
                      <Text
                        className={`text-base font-bold ${
                          dark ? 'text-white' : 'text-[#242424]'
                        }`}
                      >
                        {role.title}
                      </Text>
                      <Text
                        className={`mt-1 text-xs leading-[18px] ${
                          dark ? 'text-muted' : 'text-[#666666]'
                        }`}
                      >
                        {role.description}
                      </Text>
                    </View>
                    <PopOnChange value={selected ? 'checked' : 'unchecked'}>
                      <View
                        className={`mt-1 h-5 w-5 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-accent bg-accent'
                            : dark
                              ? 'border-stone-600 bg-transparent'
                              : 'border-[#CBC7BE] bg-transparent'
                        }`}
                      >
                        {selected ? (
                          <Icon name="check" size={12} color="#fff" strokeWidth={2.5} />
                        ) : null}
                      </View>
                    </PopOnChange>
                  </View>

                  <View className="ml-14 mt-3 flex-row flex-wrap gap-2">
                    {role.benefits.map((benefit) => (
                      <View
                        key={benefit}
                        className={`flex-row items-center gap-1 rounded-full px-2.5 py-1 ${
                          dark ? 'bg-white/[0.06]' : 'bg-[#F3F1EC]'
                        }`}
                      >
                        <Icon
                          name="check"
                          size={11}
                          color={selected ? '#FF6A00' : dark ? '#A8A49B' : '#777777'}
                        />
                        <Text
                          className={`text-[9px] font-medium ${
                            dark ? 'text-stone-300' : 'text-[#444444]'
                          }`}
                        >
                          {benefit}
                        </Text>
                      </View>
                    ))}
                  </View>
                </ScalePressable>
              </FadeInView>
            );
          })}
        </View>

        <FadeInView delay={320} offsetY={10}>
          <ScalePressable
            scaleTo={0.97}
            accessibilityRole="button"
            onPress={continueWithRole}
            className="mt-5 h-14 flex-row items-center justify-center gap-2 rounded-2xl bg-accent"
            style={{
              shadowColor: '#FF6A00',
              shadowOpacity: 0.35,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 4 },
              elevation: 4,
            }}
          >
            <Text className="text-sm font-bold text-white">
              Continuar como{' '}
              {roleDefinitions.find((role) => role.id === selectedRole)?.shortTitle}
            </Text>
            <Icon name="arrow-right" size={17} color="#fff" />
          </ScalePressable>
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
}
