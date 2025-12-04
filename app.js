// App.js
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddEditAnimeScreen from './screens/AddEditAnimeScreen';
import HomeScreen from './screens/HomeScreen';
import StatsScreen from './screens/StatsScreen';
import { AnimeProvider } from './state/AnimeContext';


const Stack = createNativeStackNavigator();


export default function App() {
return (
<AnimeProvider>
<NavigationContainer>
<Stack.Navigator>
<Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Mizu no Kokyū' }} />
<Stack.Screen name="AddEdit" component={AddEditAnimeScreen} options={{ title: 'Add / Edit Anime' }} />
<Stack.Screen name="Stats" component={StatsScreen} options={{ title: 'Stats' }} />
</Stack.Navigator>
</NavigationContainer>
</AnimeProvider>
);
}