import type { TextStyle } from 'react-native';

export const Brand = {
  jade: '#0B6E5F',
  marigold: '#F4A62A',
  night: '#0A1310',
} as const;

export const Colors = {
  light: {
    background: '#F3F6F4',
    surface: '#FFFFFF',
    surfaceMuted: '#E8EEEA',
    border: '#D9E2DC',
    text: '#0E1F1A',
    textSecondary: '#55665F',
    textInverse: '#FFFFFF',
    primary: Brand.jade,
    primaryPressed: '#085649',
    primarySoft: '#DCEFEA',
    onPrimary: '#FFFFFF',
    hero: Brand.jade,
    onHero: '#FFFFFF',
    onHeroMuted: '#BFE3DA',
    accent: Brand.marigold,
    onAccent: '#2A1A00',
    accentSoft: '#FDF1DC',
    accentText: '#8A5300',
    success: '#1F8A4C',
    successSoft: '#E3F4E9',
    danger: '#C8322B',
    dangerSoft: '#FBE9E7',
    overlay: 'rgba(14, 31, 26, 0.45)',
  },
  dark: {
    background: Brand.night,
    surface: '#121D19',
    surfaceMuted: '#1A2823',
    border: '#24352F',
    text: '#EAF2EE',
    textSecondary: '#9AAEA6',
    textInverse: '#FFFFFF',
    primary: '#3CC4A8',
    primaryPressed: '#2FA88F',
    primarySoft: '#12302A',
    onPrimary: '#04201A',
    hero: '#0F3B33',
    onHero: '#EAF2EE',
    onHeroMuted: '#9CCFC2',
    accent: '#F6B54A',
    onAccent: '#2A1A00',
    accentSoft: '#33270F',
    accentText: '#F6C46E',
    success: '#4CC47E',
    successSoft: '#123522',
    danger: '#F06A5F',
    dangerSoft: '#3A1916',
    overlay: 'rgba(0, 0, 0, 0.55)',
  },
} as const;

export type ThemeColors = { [K in keyof typeof Colors.light]: string };
export type ThemeColor = keyof ThemeColors;

export const CompanyTints = {
  light: [
    { bg: '#DCEFEA', fg: '#0B6E5F' },
    { bg: '#FDF1DC', fg: '#8A5300' },
    { bg: '#E4E9FB', fg: '#3446A3' },
    { bg: '#F7E3EC', fg: '#9A2E5B' },
    { bg: '#E6F1DA', fg: '#4A6B1C' },
    { bg: '#EDE5F7', fg: '#5B3C92' },
  ],
  dark: [
    { bg: '#12302A', fg: '#7FDCC6' },
    { bg: '#33270F', fg: '#F6C46E' },
    { bg: '#1C2444', fg: '#A9B6F5' },
    { bg: '#3A1B29', fg: '#F2A6C6' },
    { bg: '#1F2C12', fg: '#B5D88A' },
    { bg: '#29203B', fg: '#C9B3F0' },
  ],
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  full: 999,
} as const;

export const Fonts = {
  display: 'BricolageGrotesque-ExtraBold',
  displayBold: 'BricolageGrotesque-Bold',
  regular: 'Figtree-Regular',
  medium: 'Figtree-Medium',
  semibold: 'Figtree-SemiBold',
  bold: 'Figtree-Bold',
} as const;

export const FontFiles = {
  [Fonts.display]: require('../../assets/fonts/BricolageGrotesque-ExtraBold.ttf'),
  [Fonts.displayBold]: require('../../assets/fonts/BricolageGrotesque-Bold.ttf'),
  [Fonts.regular]: require('../../assets/fonts/Figtree-Regular.ttf'),
  [Fonts.medium]: require('../../assets/fonts/Figtree-Medium.ttf'),
  [Fonts.semibold]: require('../../assets/fonts/Figtree-SemiBold.ttf'),
  [Fonts.bold]: require('../../assets/fonts/Figtree-Bold.ttf'),
} as const;

export const Typography = {
  display: { fontFamily: Fonts.display, fontSize: 34, lineHeight: 38, letterSpacing: -0.6 },
  title: { fontFamily: Fonts.display, fontSize: 28, lineHeight: 33, letterSpacing: -0.4 },
  heading: { fontFamily: Fonts.displayBold, fontSize: 20, lineHeight: 26, letterSpacing: -0.2 },
  body: { fontFamily: Fonts.regular, fontSize: 16, lineHeight: 24 },
  bodyStrong: { fontFamily: Fonts.semibold, fontSize: 16, lineHeight: 22 },
  label: { fontFamily: Fonts.semibold, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: Fonts.medium, fontSize: 13, lineHeight: 18 },
  small: { fontFamily: Fonts.semibold, fontSize: 12, lineHeight: 16 },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof Typography;

export const TabBarHeight = 62;
