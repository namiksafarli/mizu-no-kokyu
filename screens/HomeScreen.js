// screens/HomeScreen.js
import { useLayoutEffect } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import AnimeItem from '../components/AnimeItem';
import { useAnime } from '../state/AnimeContext';


export default function HomeScreen({ navigation }) {
const { anime } = useAnime();


useLayoutEffect(() => {
navigation.setOptions({
headerRight: () => (
<View style={{ flexDirection: 'row', gap: 12 }}>
<Pressable onPress={() => navigation.navigate('Stats')}>
<Text style={{ color: '#007AFF', fontWeight: '600' }}>Stats</Text>
</Pressable>
<Pressable onPress={() => navigation.navigate('AddEdit')}>
<Text style={{ color: '#007AFF', fontWeight: '600' }}>Add</Text>
</Pressable>
</View>
),
});
}, [navigation]);


return (
<View style={{ flex: 1, backgroundColor: '#fff' }}>
{anime.length === 0 ? (
<View style={{ padding: 16 }}>
<Text>No anime yet. Tap “Add” to create your first entry.</Text>
</View>
) : (
<FlatList
data={anime}
keyExtractor={(item) => item.id}
renderItem={({ item }) => (
<AnimeItem item={item} onPress={() => navigation.navigate('AddEdit', { id: item.id })} />
)}
/>
)}
</View>
);
}