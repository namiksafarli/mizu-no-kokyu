// app/_layout.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { Stack } from 'expo-router';
import React from 'react';

import { AnimeProvider } from '../state/AnimeContext';
import { ThemeProvider, useThemeColors } from '../state/ThemeContext';

function RootStack() {
  const colors = useThemeColors();

  return (
    <Stack
  screenOptions={{
    headerTransparent: true,
    headerShadowVisible: false,
    
    headerTitleStyle: { fontWeight: '800', color: '#0F172A' },

    headerBackground: () => (
      <LinearGradient
        colors={['#4F7CEB', '#FFFFFF', '#FDE68A']} // blue → white → soft yellow
        locations={[0, 0.58, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{ height: '100%', width: '100%' }}
      />
    ),
  }}
/>

  );
}

export default function Layout() {
  return (
    <ThemeProvider>
      <AnimeProvider>
        <RootStack />
      </AnimeProvider>
    </ThemeProvider>
  );
}
