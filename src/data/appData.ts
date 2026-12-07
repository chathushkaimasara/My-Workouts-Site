export const LINKS = {
  repo: 'https://github.com/chathushkaimasara/My-Workouts',
  releasesLatest: 'https://github.com/chathushkaimasara/My-Workouts/releases/latest',
  developerProfile: 'https://github.com/chathushkaimasara',
  telegram: 'https://t.me/myworkoutsapp',
  kofi: 'https://ko-fi.com/chathushkaimasara',
  email: 'mailto:chathushkapromaxx@gmail.com',
  emailAddress: 'chathushkapromaxx@gmail.com',
  fdroidUrl: 'https://f-droid.org/',
} as const;

export interface ThemePreset {
  id: string;
  name: string;
  colors: string[];
  accentDark: string;
  accentLight: string;
  surfaceTintDark: string;
  surfaceTintLight: string;
  isMidnight?: boolean;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'default_black',
    name: 'Premium Midnight',
    colors: ['#000000', '#8E8E93'],
    accentDark: '#FFFFFF',
    accentLight: '#111113',
    surfaceTintDark: '#141414',
    surfaceTintLight: '#FFFFFF',
    isMidnight: true,
  },
  {
    id: 'blue_ocean',
    name: 'Deep Ocean',
    colors: ['#007AFF', '#00C6FF'],
    accentDark: '#38BDF8',
    accentLight: '#007AFF',
    surfaceTintDark: '#0B1726',
    surfaceTintLight: '#F0F7FF',
  },
  {
    id: 'sunset',
    name: 'Sunset Glow',
    colors: ['#FF512F', '#DD2476'],
    accentDark: '#FF6B4A',
    accentLight: '#DD2476',
    surfaceTintDark: '#201016',
    surfaceTintLight: '#FFF2F6',
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Edge',
    colors: ['#00F2FE', '#4FACFE', '#F093FB'],
    accentDark: '#00F2FE',
    accentLight: '#7C3AED',
    surfaceTintDark: '#121324',
    surfaceTintLight: '#F5F3FF',
  },
  {
    id: 'forest',
    name: 'Lush Forest',
    colors: ['#11998E', '#38EF7D'],
    accentDark: '#38EF7D',
    accentLight: '#0E7C6B',
    surfaceTintDark: '#0C1C18',
    surfaceTintLight: '#EFFDF7',
  },
  {
    id: 'lavender',
    name: 'Lavender Dream',
    colors: ['#B224EF', '#7579FF'],
    accentDark: '#C084FC',
    accentLight: '#7C3AED',
    surfaceTintDark: '#181124',
    surfaceTintLight: '#F6F2FF',
  },
  {
    id: 'ember',
    name: 'Ember Flame',
    colors: ['#FF416C', '#FF4B2B', '#FF9068'],
    accentDark: '#FF6B5B',
    accentLight: '#E11D48',
    surfaceTintDark: '#211014',
    surfaceTintLight: '#FFF1F2',
  },
  {
    id: 'neon_lime',
    name: 'Neon Lime',
    colors: ['#00FF87', '#60EFFF'],
    accentDark: '#00FF87',
    accentLight: '#059669',
    surfaceTintDark: '#0B1D17',
    surfaceTintLight: '#ECFDF5',
  },
];

export interface LiveIndicatorOption {
  id: string;
  name: string;
  hex: string | null; // null = Match Theme
}

export const LIVE_INDICATOR_PRESETS: LiveIndicatorOption[] = [
  { id: 'match', name: 'Match Theme', hex: null },
  { id: 'classic_green', name: 'Classic Green', hex: '#22C55E' },
  { id: 'neon_green', name: 'Neon Green', hex: '#B6F542' },
  { id: 'live_red', name: 'Live Red', hex: '#EF4444' },
  { id: 'electric_blue', name: 'Electric Blue', hex: '#007AFF' },
  { id: 'cyan_pulse', name: 'Cyan Pulse', hex: '#00E5FF' },
  { id: 'amber_glow', name: 'Amber Glow', hex: '#FF9500' },
  { id: 'violet', name: 'Violet', hex: '#AF52DE' },
  { id: 'hot_pink', name: 'Hot Pink', hex: '#FF2D55' },
];

export interface AppIconVariant {
  id: 'dark' | 'light' | 'legacy';
  name: string;
  subtitle: string;
  src: string;
  thumbSrc: string;
}

export const APP_ICON_VARIANTS: AppIconVariant[] = [
  {
    id: 'dark',
    name: 'Dark',
    subtitle: 'Default minimal matte black',
    src: 'images/app_icon_dark.png',
    thumbSrc: 'images/thumbs/app_icon_dark.png',
  },
  {
    id: 'light',
    name: 'Light',
    subtitle: 'Minimal crisp white',
    src: 'images/app_icon_light.png',
    thumbSrc: 'images/thumbs/app_icon_light.png',
  },
  {
    id: 'legacy',
    name: 'Legacy',
    subtitle: 'Classic chrome metallic',
    src: 'images/app_icon.webp',
    thumbSrc: 'images/app_icon.webp',
  },
];

export interface ScreenshotItem {
  id: 'welcome' | 'home' | 'workout' | 'progress';
  label: string;
  title: string;
  src: string;
  width: number;
  height: number;
}

export const REAL_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'home',
    label: 'Home',
    title: 'Home Schedule & Calendar',
    src: 'images/screenshots/2-home.webp',
    width: 464,
    height: 1006,
  },
  {
    id: 'workout',
    label: 'Workout',
    title: 'Workout Routine & Active Rest',
    src: 'images/screenshots/3-workout.webp',
    width: 463,
    height: 1012,
  },
  {
    id: 'progress',
    label: 'Progress',
    title: 'Progress & Charts',
    src: 'images/screenshots/4-progress.webp',
    width: 463,
    height: 1008,
  },
  {
    id: 'welcome',
    label: 'Welcome',
    title: 'Welcome & Onboarding',
    src: 'images/screenshots/1-welcome.webp',
    width: 467,
    height: 1012,
  },
];

export interface MapProviderItem {
  id: 'osm_standard' | 'osm_hot' | 'opentopomap' | 'carto';
  name: string;
  subtitle: string;
  attribution: string;
}

export const MAP_PROVIDERS: MapProviderItem[] = [
  {
    id: 'osm_standard',
    name: 'OpenStreetMap',
    subtitle: 'Free • No API key required',
    attribution: '© OpenStreetMap contributors',
  },
  {
    id: 'osm_hot',
    name: 'OSM Humanitarian',
    subtitle: 'Free • Clean street style',
    attribution: '© OpenStreetMap contributors · HOT',
  },
  {
    id: 'opentopomap',
    name: 'OpenTopoMap',
    subtitle: 'Free • Terrain & trails (z17)',
    attribution: '© OpenTopoMap (CC-BY-SA)',
  },
  {
    id: 'carto',
    name: 'Carto Basemaps',
    subtitle: 'Dark / Light crisp vector style',
    attribution: '© CARTO · © OpenStreetMap',
  },
];

export interface MapColorTheme {
  id: string;
  name: string;
  swatch: string;
  bgDark: string;
  roadDark: string;
  accentDark: string;
  bgLight: string;
  roadLight: string;
  accentLight: string;
}

export const MAP_COLOR_THEMES: MapColorTheme[] = [
  {
    id: 'auto',
    name: 'Auto',
    swatch: '#8E8E93',
    bgDark: '#0C0D10',
    roadDark: '#262830',
    accentDark: '#E8F54F',
    bgLight: '#EFF2F6',
    roadLight: '#CBD5E1',
    accentLight: '#111827',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    swatch: '#141418',
    bgDark: '#050507',
    roadDark: '#262632',
    accentDark: '#E0E0E8',
    bgLight: '#E5E7EB',
    roadLight: '#9CA3AF',
    accentLight: '#111827',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    swatch: '#0A4DA2',
    bgDark: '#061126',
    roadDark: '#1A3B70',
    accentDark: '#60A5FA',
    bgLight: '#E8F1FD',
    roadLight: '#93C5FD',
    accentLight: '#1D4ED8',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    swatch: '#0E6B47',
    bgDark: '#061912',
    roadDark: '#134E36',
    accentDark: '#34D399',
    bgLight: '#ECFDF5',
    roadLight: '#6EE7B7',
    accentLight: '#047857',
  },
  {
    id: 'crimson',
    name: 'Crimson',
    swatch: '#9F1239',
    bgDark: '#19060E',
    roadDark: '#52142A',
    accentDark: '#FB7185',
    bgLight: '#FFF1F2',
    roadLight: '#FDA4AF',
    accentLight: '#BE123C',
  },
  {
    id: 'sepia',
    name: 'Sepia',
    swatch: '#B45309',
    bgDark: '#1A1205',
    roadDark: '#4B320D',
    accentDark: '#FDE68A',
    bgLight: '#FEF3C7',
    roadLight: '#FCD34D',
    accentLight: '#B45309',
  },
  {
    id: 'natural',
    name: 'Daylight',
    swatch: '#60B669',
    bgDark: '#101A14',
    roadDark: '#2D4736',
    accentDark: '#4ADE80',
    bgLight: '#F4F7F2',
    roadLight: '#C8DEC4',
    accentLight: '#15803D',
  },
];

export interface ApkBuildOption {
  file: string;
  abi: string;
  title: string;
  description: string;
  recommended?: boolean;
}

export const APK_BUILDS: ApkBuildOption[] = [
  {
    file: 'app-arm64-v8a-release.apk',
    abi: 'ARM64-v8a',
    title: 'Modern 64-bit ARM phones',
    description: 'Recommended for almost all Android smartphones released in recent years.',
    recommended: true,
  },
  {
    file: 'app-armeabi-v7a-release.apk',
    abi: 'ARMv7a',
    title: 'Older 32-bit ARM Android phones',
    description: 'Lightweight build tailored for legacy 32-bit ARM Android handsets.',
  },
  {
    file: 'app-x86_64-release.apk',
    abi: 'x86_64',
    title: 'Android x86_64 tablets & emulators',
    description: 'Native binary for Intel/AMD Android tablets, ChromeOS containers, and emulators.',
  },
];

export const RELEASE_NOTES_252 = [
  {
    title: 'Instant Rest Timer Live Notification Teardown Sync',
    detail:
      'Calls stopForeground before notification cancellation with a cancellation race guard and Reset dismissal so Stop, Skip, Uncheck, or Reset dismisses both the in-app pill and Android live notification immediately.',
  },
  {
    title: 'Zero-Jank Navigation & Smooth Settings Pop-Out',
    detail:
      'Tuned horizontal PageView tab transitions, lazy micro-interaction animation controllers, RepaintBoundary wrapping, and anchored top-right Settings pop-out scaling.',
  },
  {
    title: 'Centered Navbar Dumbbell Pill Alignment',
    detail:
      'Recentered the dumbbell icon cleanly inside the gliding LiquidPillIndicator floating bottom dock across screen widths.',
  },
  {
    title: 'Smooth Animated Map Camera Recentering',
    detail:
      'Interpolated camera panning and zoom recentering when enabling GPS tracking or tapping the my_location button in the Running Tracker.',
  },
];

export const TECH_STACK = [
  'Flutter',
  'Dart',
  'Kotlin',
  'Jetpack Glance',
  'Material 3 / Material You',
  'OpenStreetMap (flutter_map)',
  'Google Health Connect',
  'Android Promoted Ongoing Notifications',
];
