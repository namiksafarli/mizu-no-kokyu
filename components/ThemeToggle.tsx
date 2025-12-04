import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../state/ThemeContext';

export default function ThemeToggle() {
  const { mode, toggle, colors } = useTheme();
  
  const iconName = mode === 'dark' ? 'sunny-outline' : 'moon-outline';
  const iconColor = mode === 'dark' ? '#F59E0B' /* amber-500 */ : colors.text;

  const chipBg = mode === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)';
  const chipBorder = mode === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.10)';

  return (
    <Pressable onPress={toggle} hitSlop={10} style={{ paddingHorizontal: 4, paddingVertical: 2 }}>
      <View
        style={{
          borderRadius: 999,
          paddingHorizontal: 8,
          paddingVertical: 6,
          backgroundColor: chipBg,
          borderWidth: 1,
          borderColor: chipBorder,
        }}
      >
        <Ionicons name={iconName} size={18} color={iconColor} />
      </View>
    </Pressable>
  );
}
