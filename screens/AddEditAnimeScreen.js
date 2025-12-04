// screens/AddEditAnimeScreen.js
import { useMemo, useState } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import { useAnime } from '../state/AnimeContext';


const STATUSES = ['Watching', 'Completed', 'On-Hold', 'Plan to Watch'];


export default function AddEditAnimeScreen({ route, navigation }) {
    const { id } = route.params ?? {};
    const { anime, addAnime, updateAnime, removeAnime } = useAnime();

    const existing = useMemo(() => anime.find((a) => a.id === id), [anime, id]);

    const [title, setTitle] = useState(existing?.title || '');
    const [status, setStatus] = useState(existing?.status || 'Watching');
    const [episodesWatched, setEpisodesWatched] = useState(String(existing?.episodesWatched ?? 0));
    const [totalEpisodes, setTotalEpisodes] = useState(String(existing?.totalEpisodes ?? ''));
    const [rating, setRating] = useState(existing?.rating != null ? String(existing.rating) : '');

    const onSave = () => {
        if (!title.trim()) {
            Alert.alert('Title required');
            return;
        }
        const payload = {
            title: title.trim(),
            status,
            episodesWatched: Number(episodesWatched) || 0,
            totalEpisodes: totalEpisodes ? Number(totalEpisodes) : undefined,
            rating: rating ? Math.min(10, Math.max(0, Number(rating))) : undefined,
        };
        if (existing) {
            updateAnime(existing.id, payload);
        } else {
            addAnime(payload);
        }
        navigation.goBack();
    };

    const onDelete = () => {
        if (!existing) return;
        Alert.alert('Delete', `Remove "${existing.title}"?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                    removeAnime(existing.id);
                    navigation.goBack();
                },
            },
        ]);
    };

    return (
        <View style={{ padding: 16 }}>
            <Text style={{ marginBottom: 6 }}>Title</Text>
            <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="e.g., Jujutsu Kaisen"
                style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 12 }}
            />
        </View>
    );
}
