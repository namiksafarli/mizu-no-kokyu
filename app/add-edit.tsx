import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { useAnime } from '../state/AnimeContext';

type AnimeItem = {
  id: string;
  title: string;
  status: string;
  episodesWatched: number;
  totalEpisodes?: number;
  rating?: number;
};

const STATUSES = ['Watching', 'Completed', 'On-Hold', 'Plan to Watch'] as const;

export default function AddEditAnimeScreen() {
  const router = useRouter();

  
  const params = useLocalSearchParams<{
    id?: string;
    title?: string;
    totalEpisodes?: string;
    seasons?: string;
  }>();

  const id = params.id as string | undefined;
  const initialTitle = params.title as string | undefined;
  const initialTotal = params.totalEpisodes as string | undefined;
  const initialSeasons = params.seasons as string | undefined;

  const { anime, addAnime, updateAnime, removeAnime } = useAnime() as {
    anime: AnimeItem[];
    addAnime: (item: Omit<AnimeItem, 'id'>) => void;
    updateAnime: (id: string, patch: Partial<Omit<AnimeItem, 'id'>>) => void;
    removeAnime: (id: string) => void;
  };

  const existing = useMemo<AnimeItem | undefined>(() => {
    return id ? anime.find((a) => a.id === id) : undefined;
  }, [anime, id]);

  const [title, setTitle] = useState(existing?.title ?? initialTitle ?? '');
  const [status, setStatus] = useState<string>(existing?.status ?? 'Watching');
  const [episodesWatched, setEpisodesWatched] = useState(String(existing?.episodesWatched ?? 0));
  const [totalEpisodes, setTotalEpisodes] = useState(
    String(existing?.totalEpisodes ?? initialTotal ?? '')
  );
  const [rating, setRating] = useState(existing?.rating != null ? String(existing.rating) : '');

  const seasonsHint = initialSeasons || '';
  const totalHint = initialTotal || '';

  const onSave = () => {
    if (!title.trim()) return Alert.alert('Title required');

    const payload: Omit<AnimeItem, 'id'> = {
      title: title.trim(),
      status,
      episodesWatched: Number(episodesWatched) || 0,
      totalEpisodes: totalEpisodes ? Number(totalEpisodes) : undefined,
      rating: rating ? Math.min(10, Math.max(0, Number(rating))) : undefined,
    };

    if (payload.status === 'Completed') {
  const known = payload.totalEpisodes || Number(totalEpisodes) || 0;
  if (known > 0) {
    payload.totalEpisodes = known;
    payload.episodesWatched = known;
  }
}

    existing ? updateAnime(existing.id, payload) : addAnime(payload);
    router.back();
  };

  const onDelete = () => {
    if (!existing) return;
    Alert.alert('Delete', `Remove "${existing.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { removeAnime(existing.id); router.back(); } },
    ]);
  };

  return (
    <View style={{ padding: 16 }}>
      <Stack.Screen options={{ title: 'Add / Edit Anime' }} />

      <Text style={{ marginBottom: 6, color: '#0F172A' }}>Title</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="e.g., Death Note"
        style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 6, backgroundColor: '#fff' }}
      />
      {(seasonsHint || totalHint) ? (
        <Text style={{ color: '#64748B', marginBottom: 10 }}>
          Catalog info — Seasons: {seasonsHint || '—'} • Episodes: {totalHint || '—'}
        </Text>
      ) : null}

      <Text style={{ marginBottom: 6, color: '#0F172A' }}>Status</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 }}>
        {STATUSES.map((s) => {
          const active = s === status;
          return (
            <Pressable
              key={s}
              onPress={() => setStatus(s)}
              style={{
                paddingVertical: 6, paddingHorizontal: 10, borderRadius: 16,
                borderWidth: 1, borderColor: active ? '#007AFF' : '#ccc',
                backgroundColor: active ? '#E6F0FF' : '#fff', marginRight: 8, marginBottom: 8,
              }}
            >
              <Text>{s}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={{ marginBottom: 6, color: '#0F172A' }}>Episodes Watched</Text>
      <TextInput
        keyboardType="number-pad"
        value={episodesWatched}
        onChangeText={setEpisodesWatched}
        style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 12, backgroundColor: '#fff' }}
      />

      <Text style={{ marginBottom: 6, color: '#0F172A' }}>Total Episodes (optional)</Text>
      <TextInput
        keyboardType="number-pad"
        value={totalEpisodes}
        onChangeText={setTotalEpisodes}
        placeholder="e.g., 37"
        style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 12, backgroundColor: '#fff' }}
      />

      <Text style={{ marginBottom: 6, color: '#0F172A' }}>Rating (0–10, optional)</Text>
      <TextInput
        keyboardType="decimal-pad"
        value={rating}
        onChangeText={setRating}
        placeholder="e.g., 8.5"
        style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 12, backgroundColor: '#fff' }}
      />

      <View style={{ flexDirection: 'row', marginTop: 8 }}>
        <Pressable onPress={onSave} style={{ backgroundColor: '#007AFF', padding: 12, borderRadius: 8, marginRight: 12 }}>
          <Text style={{ color: 'white', fontWeight: '600' }}>Save</Text>
        </Pressable>
        {existing && (
          <Pressable onPress={onDelete} style={{ padding: 12, borderRadius: 8, borderColor: '#f33', borderWidth: 1 }}>
            <Text style={{ color: '#f33', fontWeight: '600' }}>Delete</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
