import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Icon } from './icon';

export function CatalogSearch() {
  const [query, setQuery] = useState('');

  function searchCatalog() {
    router.push({ pathname: '/catalog', params: { query: query.trim() } });
  }

  return (
    <View className="mx-5 mb-2 h-12 flex-row items-center rounded-full border border-white/[0.10] bg-card px-3.5">
      <Icon name="search" size={18} color="#A09B91" />
      <TextInput
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={searchCatalog}
        placeholder="Buscar produtos, lojas ou marcas..."
        placeholderTextColor="#88847B"
        returnKeyType="search"
        className="flex-1 py-0 text-sm text-white"
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Buscar no catálogo"
        onPress={searchCatalog}
        className="ml-2 h-9 w-9 items-center justify-center rounded-full bg-orange-400/[0.10]"
      >
        <Icon name="sparkles" size={16} color="#FFAC68" />
      </Pressable>
    </View>
  );
}
