// app/modal.tsx
import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useAnime } from '../state/AnimeContext';

export default function ModalDetails() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { anime, updateAnime, removeAnime } = useAnime() as any;

  const item = useMemo(() => anime.find((a: any) => a.id === id), [anime, id]);
  if (!item) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Not found.</Text>
      </View>
    );
  }

  const incEp = () => {
    const next = (item.episodesWatched ?? 0) + 1;
    updateAnime(item.id, { episodesWatched: next });
  };

  const markDone = () => {
    const total = item.totalEpisodes ?? item.episodesWatched ?? 0;
    updateAnime(item.id, { status: 'Completed', episodesWatched: total });
  };

  const del = () => {
    removeAnime(item.id);
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <Stack.Screen options={{ title: 'Details', presentation: 'modal' }} />

      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: '800', color: '#0F172A' }}>{item.title}</Text>
        <Text style={{ marginTop: 6, color: '#334155' }}>
          Status: {item.status} • Ep {item.episodesWatched}/{item.totalEpisodes ?? '?'}
          {item.rating != null ? ` • ★ ${item.rating}/10` : ''}
        </Text>

        <View style={{ height: 10 }} />

        <View style={{ flexDirection: 'row' }}>
          <Pressable
            onPress={incEp}
            style={{ backgroundColor: '#0EA5E9', paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, marginRight: 10 }}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>
              <Ionicons name="add-circle" size={16} color="#fff" /> Add Episode
            </Text>
          </Pressable>

          <Pressable
            onPress={markDone}
            style={{ backgroundColor: '#22C55E', paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, marginRight: 10 }}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>
              <Ionicons name="checkmark-done" size={16} color="#fff" /> Complete
            </Text>
          </Pressable>

          <Pressable
            onPress={del}
            style={{ borderColor: '#EF4444', borderWidth: 1, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12 }}
          >
            <Text style={{ color: '#EF4444', fontWeight: '700' }}>
              <Ionicons name="trash" size={16} color="#EF4444" /> Delete
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
