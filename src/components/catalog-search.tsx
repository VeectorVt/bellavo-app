import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Icon } from './icon';
import { ScalePressable } from './motion';

export function CatalogSearch({
  light = false,
  horizontalMargin = true,
}: {
  light?: boolean;
  horizontalMargin?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  function searchCatalog() {
    router.push({ pathname: '/catalog', params: { query: query.trim() } });
  }

  return (
    <View
      className={`${horizontalMargin ? 'mx-5' : ''} mb-2 h-12 flex-row items-center rounded-full border px-3.5 ${
        focused
          ? light
            ? 'border-accent bg-white'
            : 'border-accent/80 bg-raised'
          : light
            ? 'border-[#E8E5E0] bg-white'
            : 'border-white/[0.10] bg-card'
      }`}
      style={
        focused
          ? {
              shadowColor: '#FF6A00',
              shadowOpacity: light ? 0.16 : 0.25,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 2 },
              elevation: 3,
            }
          : light
            ? {
                shadowColor: '#000',
                shadowOpacity: 0.04,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 2 },
                elevation: 1,
              }
            : undefined
      }
    >
      <Icon
        name="search"
        size={18}
        color={focused ? '#FF6A00' : light ? '#777777' : '#A09B91'}
      />
      <TextInput
        value={query}
        onChangeText={setQuery}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onSubmitEditing={searchCatalog}
        placeholder="Buscar produtos, lojas ou marcas..."
        placeholderTextColor={light ? '#888888' : '#88847B'}
        returnKeyType="search"
        className={`ml-2 flex-1 py-0 text-sm ${light ? 'text-[#252525]' : 'text-white'}`}
      />
      {query.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Limpar busca"
          onPress={() => setQuery('')}
          className="mr-1 h-7 w-7 items-center justify-center rounded-full"
        >
          <Icon name="close" size={14} color={light ? '#777777' : '#9B978E'} />
        </Pressable>
      ) : null}
      <ScalePressable
        scaleTo={0.88}
        accessibilityRole="button"
        accessibilityLabel="Buscar no catálogo"
        onPress={searchCatalog}
        className={`ml-1 h-9 w-9 items-center justify-center rounded-full ${
          query.trim().length > 0
            ? 'bg-accent'
            : light
              ? 'bg-accent/10'
              : 'bg-orange-400/[0.12]'
        }`}
      >
        <Icon
          name="sparkles"
          size={16}
          color={query.trim().length > 0 ? '#FFFFFF' : light ? '#E05800' : '#FFAC68'}
        />
      </ScalePressable>
    </View>
  );
}
