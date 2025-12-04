import { Ionicons } from '@expo/vector-icons';
import React, { useMemo } from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { CatalogItem, findSuggestions, getCatalogCounts } from '../constants/animeCatalog';
import { colors } from '../constants/theme';

type Props = {
  value: string;
  onChange: (s: string) => void;
  onPick: (item: CatalogItem) => void;
};

export default function SearchBar({ value, onChange, onPick }: Props) {
  const suggestions: CatalogItem[] = useMemo(() => findSuggestions(value), [value]);

  return (
    <View style={{ marginHorizontal: 16, marginTop: 10, zIndex: 5 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.cardBg,
          borderRadius: 12,
          paddingHorizontal: 12,
          borderWidth: 1,
          borderColor: colors.border,
        }}
      >
        <Ionicons name="search" size={18} color={colors.subtext} />
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder="Search anime…"
          placeholderTextColor={colors.subtext}
          style={{ flex: 1, paddingVertical: 10, marginLeft: 8, color: colors.text }}
        />
        {value ? (
          <Pressable onPress={() => onChange('')}>
            <Ionicons name="close-circle" size={18} color={colors.subtext} />
          </Pressable>
        ) : null}
      </View>

      {suggestions.length > 0 && (
        <View
          style={{
            marginTop: 6,
            backgroundColor: colors.cardBg,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: colors.border,
            overflow: 'hidden',
          }}
        >
          <FlatList
            data={suggestions}
            keyExtractor={(s) => s.title}
            renderItem={({ item }) => {
              const merged = getCatalogCounts(item.title);
              const seasons = merged.seasons ?? item.seasons;
              const episodes = merged.episodes ?? item.episodes;
              const type = merged.type ?? item.type;

              return (
                <Pressable
                  onPress={() => onPick(item)}
                  style={{ paddingVertical: 10, paddingHorizontal: 12 }}
                >
                  <Text style={{ color: colors.text, fontWeight: '700' }}>
                    {item.title}
                    {type === 'film' ? ' (Film)' : ''}
                  </Text>
                  <Text style={{ color: colors.subtext, marginTop: 2, fontSize: 12 }}>
                    {type === 'film'
                      ? 'Film'
                      : `Seasons: ${seasons ?? '—'}   •   Episodes: ${episodes ?? '—'}`}
                  </Text>
                </Pressable>
              );
            }}
          />
        </View>
      )}
    </View>
  );
}
