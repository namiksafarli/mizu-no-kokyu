import { Stack } from 'expo-router';
import React from 'react';
import { Dimensions, View } from 'react-native';
import { BarChart, PieChart } from 'react-native-chart-kit';
import { useAnime } from '../state/AnimeContext';
import { colors } from '../theme/colors';

type AnimeItem = { status: string };

const labels = ['Watching', 'Completed', 'On-Hold', 'Plan'];

export default function StatsScreen() {
  const { anime } = useAnime() as { anime: AnimeItem[] };
  const counts = labels.map((s, i) =>
    anime.filter((a: AnimeItem) => (i === 3 ? a.status === 'Plan to Watch' : a.status === s)).length
  );

  const width = Dimensions.get('window').width - 32;

  const pie = [
    { name: 'Completed', count: counts[1], color: '#22C55E' },
    { name: 'Watching', count: counts[0], color: '#0EA5E9' },
    { name: 'On-Hold', count: counts[2], color: '#F59E0B' },
    { name: 'Plan', count: counts[3], color: '#94A3B8' },
  ].filter((s) => s.count > 0);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingVertical: 16 }}>
      <Stack.Screen options={{ title: 'Stats' }} />

      <BarChart
        data={{ labels, datasets: [{ data: counts }] }}
        width={width}
        height={220}
        showValuesOnTopOfBars
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          decimalPlaces: 0,
          color: (o = 1) => `rgba(2, 132, 199, ${o})`,
          labelColor: (o = 1) => `rgba(15, 23, 42, ${o})`,
          propsForBackgroundLines: { stroke: colors.border },
          barPercentage: 0.6,
        } as any}
        style={{ marginLeft: 16, borderRadius: 12 }}
      />

      <View style={{ marginTop: 16, alignItems: 'center' }}>
        <PieChart
          data={pie.map((p) => ({ ...p, population: p.count, legendFontColor: '#0F172A', legendFontSize: 12 }))}
          width={width}
          height={220}
          accessor="population"
          hasLegend
          chartConfig={{
            color: () => '#0F172A',
          } as any}
          backgroundColor="transparent"
          paddingLeft="0"
        />
      </View>
    </View>
  );
}
