import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

export function CatalogSearch() {
  const [query, setQuery] = useState('');

  function searchCatalog() {
    router.push({ pathname: '/catalog', params: { query: query.trim() } });
  }

  return (
    <View className="mx-5 mb-2 h-12 flex-row items-center rounded-full border border-stroke bg-panel px-3.5">
      <Text className="mr-2 text-2xl text-stone-400">⌕</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={searchCatalog}
        placeholder="Buscar produtos, lojas ou marcas..."
        placeholderTextColor="#888783"
        returnKeyType="search"
        className="flex-1 py-0 text-sm text-white"
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Buscar no catálogo"
        onPress={searchCatalog}
        className="ml-2"
      >
        <Text className="text-lg text-orange-300">✦</Text>
      </Pressable>
    </View>
  );
}
