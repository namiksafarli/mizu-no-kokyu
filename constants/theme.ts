/**
 * App theming: light & dark palettes + fonts.
 * - `colors` exports the LIGHT palette for backward compatibility.
 * - `palettes.light` / `palettes.dark` are the full themes.
 * - Use ThemeContext (below) to switch at runtime.
 */

import { Platform } from 'react-native';

export type Mode = 'light' | 'dark';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

const light = {
  appBg:    '#F5F7FB',  
  cardBg:   '#FFFFFF',
  border:   '#E3E8F4',
  text:     '#0F172A',
  subtext:  '#64748B',
  primary:  '#5B8DEF',
  primaryDark: '#3B6BE0',
  accent:   '#A78BFA',
  chipWatching:  '#DBEAFE',
  chipCompleted: '#DCFCE7',
  chipOnHold:    '#FEF9C3',
  chipPlanned:   '#F1F5F9',
  progress: '#0EA5E9',
  overlay: 'rgba(0,0,0,0.04)',
  tint: tintColorLight,
};

const dark = {
  appBg:    '#0B1220',
  cardBg:   '#101826',
  border:   '#1D2740',
  text:     '#E6EDF7',
  subtext:  '#97A1B7',
  primary:  '#7FA3FF',
  primaryDark: '#9AB5FF',
  accent:   '#C2A6FF',
  chipWatching:  '#0E2A52',
  chipCompleted: '#0F3B2A',
  chipOnHold:    '#3B3510',
  chipPlanned:   '#121826',
  progress: '#7CB9FF',
  overlay: 'rgba(255,255,255,0.06)',
  tint: tintColorDark,
};


export const palettes = { light, dark };
export type Palette = typeof light;

export const colors = light;


export const getPalette = (mode: Mode): Palette => (mode === 'dark' ? dark : light);


export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
