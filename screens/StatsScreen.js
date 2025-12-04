// screens/StatsScreen.js
import { Dimensions, View } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { useAnime } from '../state/AnimeContext';


const labels = ['Watching', 'Completed', 'On-Hold', 'Plan'];


export default function StatsScreen() {
const { anime } = useAnime();
const counts = labels.map((s, i) =>
anime.filter((a) => (i === 3 ? a.status === 'Plan to Watch' : a.status === s)).length
);


const width = Dimensions.get('window').width - 32;


return (
<View style={{ flex: 1, backgroundColor: '#fff', paddingVertical: 16 }}>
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
color: (o = 1) => `rgba(0,0,0,${o})`,
labelColor: (o = 1) => `rgba(0,0,0,${o})`,
propsForBackgroundLines: { stroke: '#eee' },
}}
style={{ marginLeft: 16, borderRadius: 12 }}
/>
</View>
);
}