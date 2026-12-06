import { ScrollView, Text, View } from 'react-native';
import { AppShell } from '../components/app-shell';

export default function ProfileScreen() {
  return (
    <AppShell>
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pb-6 pt-5"
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-2 text-[10px] font-extrabold tracking-[1.8px] text-orange-300">
          SUA CONTA
        </Text>
        <Text className="text-2xl font-bold text-white">Perfil</Text>

        <View className="mt-5 items-center rounded-2xl border border-stroke bg-panel px-6 py-8">
          <View className="mb-3 h-16 w-16 items-center justify-center rounded-full border border-orange-900 bg-raised">
            <Text className="text-3xl text-accent">♙</Text>
          </View>
          <Text className="text-lg font-bold text-white">Victor</Text>
          <Text className="mt-1 text-sm text-muted">Bem-vindo à Bellavo</Text>
        </View>

        <View className="mt-4 rounded-2xl border border-stroke bg-panel p-4">
          <Text className="font-bold text-white">Sua experiência</Text>
          <Text className="mt-2 text-sm leading-5 text-muted">
            Esta área será conectada à sua conta quando o backend estiver
            disponível.
          </Text>
        </View>
      </ScrollView>
    </AppShell>
  );
}
