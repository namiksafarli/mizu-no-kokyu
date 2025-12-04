// components/AnimeItems.js
import React from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { getCatalogCounts } from '../constants/animeCatalog';
import { colors } from '../constants/theme';

export default function AnimeItem({ item, onPress, onDelete, onComplete }) {
  const { type, episodes: catalogTotal } = getCatalogCounts(item.title || '');
  const total = item.totalEpisodes ?? catalogTotal ?? 0;
  const watched = item.episodesWatched ?? 0;
  const progress = total ? Math.min(1, watched / total) : 0;

  const chipBg =
    item.status === 'Watching'
      ? colors.chipWatching
      : item.status === 'Completed'
      ? colors.chipCompleted
      : item.status === 'On-Hold'
      ? colors.chipOnHold
      : colors.chipPlanned;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={() =>
        Alert.alert(item.title, 'Actions', [
          { text: 'Cancel', style: 'cancel' },
          ...(item.status !== 'Completed'
            ? [{ text: 'Mark Completed', onPress: onComplete }]
            : []),
          { text: 'Remove', style: 'destructive', onPress: onDelete },
        ])
      }
      style={{
        backgroundColor: colors.cardBg,
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 8,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
        elevation: 2,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: '800', color: colors.text }}>{item.title}</Text>
      {type === 'film' && <Text style={{ color: colors.subtext, marginTop: 4 }}>Film</Text>}

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }}>
        <View
          style={{
            paddingVertical: 4,
            paddingHorizontal: 10,
            borderRadius: 999,
            backgroundColor: chipBg,
            borderWidth: 1,
            borderColor: colors.border,
            marginRight: 10,
            marginBottom: 6,
          }}
        >
          <Text style={{ fontSize: 12, color: colors.text }}>{item.status}</Text>
        </View>

        <Text style={{ marginRight: 12, color: colors.subtext, marginBottom: 6 }}>
          Ep {watched}/{total || '?'}
        </Text>

        {item.rating != null && (
          <Text style={{ color: colors.subtext, marginBottom: 6 }}>★ {item.rating}/10</Text>
        )}
      </View>

      {total ? (
        <View
          style={{
            height: 6,
            backgroundColor: colors.border,
            borderRadius: 6,
            marginTop: 8,
          }}
        >
          <View
            style={{
              width: `${progress * 100}%`,
              height: 6,
              backgroundColor: colors.progress,
              borderRadius: 6,
            }}
          />
        </View>
      ) : null}
    </Pressable>
  );
}
