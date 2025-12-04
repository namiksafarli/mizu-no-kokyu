// state/AnimeContext.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';


const AnimeContext = createContext();


export function AnimeProvider({ children }) {
const [anime, setAnime] = useState([]);


useEffect(() => {
(async () => {
try {
const json = await AsyncStorage.getItem('ANIME_LIST');
if (json) setAnime(JSON.parse(json));
} catch (e) {
console.warn('Failed to load list', e);
}
})();
}, []);


useEffect(() => {
AsyncStorage.setItem('ANIME_LIST', JSON.stringify(anime)).catch(() => {});
}, [anime]);


const addAnime = (item) =>
setAnime((prev) => [{ ...item, id: Date.now().toString(), createdAt: Date.now() }, ...prev]);


const updateAnime = (id, patch) =>
setAnime((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));


const removeAnime = (id) => setAnime((prev) => prev.filter((a) => a.id !== id));


return (
<AnimeContext.Provider value={{ anime, addAnime, updateAnime, removeAnime }}>
{children}
</AnimeContext.Provider>
);
}


export const useAnime = () => useContext(AnimeContext);