import { Platform } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconName =
  | 'arrow-left'
  | 'arrow-right'
  | 'bag'
  | 'box'
  | 'check'
  | 'chevron-down'
  | 'clock'
  | 'close'
  | 'compass'
  | 'delivery'
  | 'dollar'
  | 'edit'
  | 'heart'
  | 'home'
  | 'layers'
  | 'map-pin'
  | 'menu'
  | 'moon'
  | 'navigation'
  | 'package'
  | 'plus'
  | 'search'
  | 'settings'
  | 'shield-check'
  | 'sparkles'
  | 'sun'
  | 'star'
  | 'store'
  | 'tag'
  | 'truck'
  | 'user'
  | 'zap';

type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  fill?: string;
};

const iconPaths: Record<IconName, string[]> = {
  'arrow-left': ['M19 12H5', 'm12 19-7-7 7-7'],
  'arrow-right': ['M5 12h14', 'm12 5 7 7-7 7'],
  bag: [
    'M5 8h14l1 13H4L5 8Z',
    'M9 8V6a3 3 0 0 1 6 0v2',
  ],
  box: [
    'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z',
    'm12 12 8-4.5',
    'm12 12v9',
    'm12 12L4 7.5',
    'm8 5.2 8 4.5',
  ],
  check: ['m5 12 4 4L19 6'],
  'chevron-down': ['m6 9 6 6 6-6'],
  clock: [
    'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z',
    'M12 6v6l4 2',
  ],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  compass: [
    'm16.2 7.8-2.9 6.1-6.1 2.9 2.9-6.1 6.1-2.9Z',
    'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0Z',
  ],
  delivery: ['M14 9h4l3 3v5h-7z'],
  dollar: ['M12 2v20', 'M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'],
  edit: ['M12 20h9', 'M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z'],
  heart: [
    'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z',
  ],
  home: ['m3 10 9-7 9 7', 'M5 9v12h14V9', 'M9 21v-7h6v7'],
  layers: ['m12 2 10 5-10 5L2 7l10-5Z', 'm2 17 10 5 10-5', 'm2 12 10 5 10-5'],
  'map-pin': [
    'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z',
    'M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  ],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  moon: ['M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z'],
  navigation: ['m3 11 19-9-9 19-2-8-8-2Z'],
  package: [
    'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z',
    'm12 12 8-4.5',
    'm12 12v9',
    'm12 12L4 7.5',
  ],
  plus: ['M12 5v14', 'M5 12h14'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.35-4.35'],
  settings: [
    'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
    'm19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .8v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.8l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.8-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .8-3l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.8v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .8l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .8 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.8 3Z',
  ],
  'shield-check': ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z', 'm9 12 2 2 4-4'],
  sparkles: [
    'm12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z',
    'm19 14 1.3 2.7L23 18l-2.7 1.3L19 22l-1.3-2.7L15 18l2.7-1.3L19 14Z',
  ],
  sun: [
    'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
    'M12 2v2',
    'M12 20v2',
    'm4.93 4.93 1.42 1.42',
    'm17.65 17.65 1.42 1.42',
    'M2 12h2',
    'M20 12h2',
    'm6.35 17.65-1.42 1.42',
    'm19.07 4.93-1.42 1.42',
  ],
  star: [
    'm12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3L12 17.4l-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 3Z',
  ],
  store: ['M3 10h18', 'm5 10 1-6h12l1 6', 'M5 10v10h14V10', 'M9 20v-6h6v6'],
  tag: [
    'M12 2H2v10l9.29 9.29a1 1 0 0 0 1.42 0l8.58-8.58a1 1 0 0 0 0-1.42L12 2Z',
  ],
  truck: ['M14 10h4l3 3v5h-7z'],
  user: [
    'M20 21a8 8 0 0 0-16 0',
    'M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z',
  ],
  zap: ['M13 2 3 14h9l-1 8 10-12h-9l1-8Z'],
};

const iconCircles: Partial<Record<IconName, { cx: number; cy: number; r: number }[]>> = {
  delivery: [
    { cx: 7, cy: 18, r: 1.5 },
    { cx: 17, cy: 18, r: 1.5 },
  ],
  tag: [{ cx: 7.5, cy: 7.5, r: 1.25 }],
  truck: [
    { cx: 7.5, cy: 18.5, r: 1.5 },
    { cx: 17.5, cy: 18.5, r: 1.5 },
  ],
};

const iconRects: Partial<Record<IconName, { x: number; y: number; width: number; height: number; rx?: number }[]>> = {
  delivery: [{ x: 3, y: 5, width: 11, height: 12 }],
  truck: [{ x: 3, y: 6, width: 11, height: 12 }],
};

export function Icon({
  name,
  size = 22,
  color = '#F5F5F4',
  strokeWidth = 1.8,
  fill = 'none',
}: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      accessible={Platform.OS !== 'web' ? false : undefined}
      accessibilityRole={Platform.OS === 'web' ? 'presentation' : undefined}
    >
      {iconRects[name]?.map((rect, index) => (
        <Rect
          key={`rect-${index}`}
          {...rect}
          fill={fill}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      ))}
      {iconPaths[name].map((path, index) => (
        <Path
          key={`path-${index}`}
          d={path}
          fill={fill}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {iconCircles[name]?.map((circle, index) => (
        <Circle
          key={`circle-${index}`}
          {...circle}
          fill={fill}
          stroke={color}
          strokeWidth={strokeWidth}
        />
      ))}
    </Svg>
  );
}
