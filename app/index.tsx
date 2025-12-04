// app/index.tsx
import { useHeaderHeight } from '@react-navigation/elements';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';

import ThemeToggle from '../components/ThemeToggle';
import { useThemeColors } from '../state/ThemeContext';

import SearchBar from '../components/SearchBar';
import { getCatalogCounts } from '../constants/animeCatalog';
import { useAnime } from '../state/AnimeContext';

import AnimeItem from '../components/AnimeItems';

const TABS = ['All', 'Watching', 'Completed', 'On-Hold', 'Plan to Watch'] as const;

export default function HomeScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const headerHeight = useHeaderHeight();

  const { anime, updateAnime, removeAnime } = useAnime();
  const [q, setQ] = React.useState('');
  const [tab, setTab] = React.useState<typeof TABS[number]>('All');


  const handlePick = (item: { title: string }) => {
    const existing = anime.find(
      (a: any) => a.title.trim().toLowerCase() === item.title.trim().toLowerCase()
    );
    if (existing) {
      router.push({ pathname: '/add-edit', params: { id: existing.id } });
    } else {
      const { episodes, seasons } = getCatalogCounts(item.title);
      router.push({
        pathname: '/add-edit',
        params: {
          title: item.title,
          totalEpisodes: episodes != null ? String(episodes) : '',
          seasons: seasons != null ? String(seasons) : '',
        },
      });
    }
  };


  const counts = React.useMemo(() => {
    const c = { All: anime.length, Watching: 0, Completed: 0, 'On-Hold': 0, 'Plan to Watch': 0 } as Record<string, number>;
    anime.forEach((a: any) => { c[a.status] = (c[a.status] ?? 0) + 1; });
    return c;
  }, [anime]);


  const data = React.useMemo(() => {
    const s = q.trim().toLowerCase();
    let rows = tab === 'All' ? anime : anime.filter((a: any) => a.status === tab);
    if (s) rows = rows.filter((a: any) => a.title.toLowerCase().includes(s));
    return rows;
  }, [anime, tab, q]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.appBg, paddingTop: headerHeight + 8 }}>
      <Stack.Screen
        options={{
          title: 'Mizu no Kokyū',
          headerTransparent: true,
          headerShadowVisible: false,
          headerTitleStyle: { color: '#0F172A', fontWeight: '800' },
          headerRight: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Pressable onPress={() => router.push('/stats')} style={{ paddingHorizontal: 6, paddingVertical: 4 }}>
                <Text style={{ color: colors.primaryDark, fontWeight: '700', marginRight: 6 }}>Stats</Text>
              </Pressable>
              <ThemeToggle />
            </View>
          ),
        }}
      />

      {/* Tabs */}
      <View style={{ paddingHorizontal: 12, paddingTop: 8, flexDirection: 'row', flexWrap: 'wrap' }}>
        {TABS.map((t) => {
          const active = t === tab;

          const activeBg =
            colors.appBg === '#F5F7FB' ? '#EDF2FF' : 'rgba(127, 163, 255, 0.22)'; // light vs dark
          const activeBorder = colors.primaryDark;
          const textColor = active ? colors.primaryDark : colors.text;

          return (
            <Pressable
              key={t}
              onPress={() => setTab(t)}
              style={{
                paddingVertical: 8,
                paddingHorizontal: 14,
                borderRadius: 999,
                borderWidth: 1,
                borderColor: active ? activeBorder : colors.border,
                backgroundColor: active ? activeBg : colors.cardBg,
                marginRight: 8,
                marginBottom: 8,
              }}
            >
              <Text style={{ color: textColor, fontWeight: active ? '800' : '600' }}>
                {t} {`(${t === 'All' ? counts.All : counts[t] ?? 0})`}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Search */}
      <SearchBar value={q} onChange={setQ} onPick={handlePick} />

      {/* List */}
      {data.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text }}>
            {q ? 'No matches' : 'Nothing here yet'}
          </Text>
          <Text style={{ marginTop: 8, color: colors.subtext, textAlign: 'center' }}>
            {q ? 'Try another title or switch tabs.' : 'Tap the + button to add your first anime.'}
          </Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{ paddingVertical: 8, paddingBottom: 90, paddingTop: 4 }}
          data={data}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item }) => (
            <AnimeItem
              item={item}
              onPress={() => router.push({ pathname: '/add-edit', params: { id: item.id } })}
              onDelete={() => removeAnime(item.id)}
              onComplete={() => {
                const { episodes } = getCatalogCounts(item.title || '');
                const total = episodes ?? item.totalEpisodes ?? item.episodesWatched ?? 0;
                if (total > 0) {
                  updateAnime(item.id, {
                    status: 'Completed',
                    episodesWatched: total,
                    totalEpisodes: total,
                  });
                } else {
                  updateAnime(item.id, { status: 'Completed' });
                }
              }}
            />
          )}
        />
      )}

      {/* Floating Add Button */}
      <Pressable
        onPress={() => router.push('/add-edit')}
        style={{
          position: 'absolute',
          right: 20,
          bottom: 30,
          backgroundColor: colors.primary,
          width: 56,
          height: 56,
          borderRadius: 28,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: '#000',
          shadowOpacity: 0.15,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 6 },
          elevation: 5,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 28, lineHeight: 28, fontWeight: '700' }}>＋</Text>
      </Pressable>
    </View>
  );
}
