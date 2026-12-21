import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Defs,
  LinearGradient,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

function useSvgId(prefix: string) {
  const raw = useId();
  return `${prefix}-${raw.replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

export function PhotoScrim({
  topOpacity = 0.08,
  midOpacity = 0.28,
  bottomOpacity = 0.84,
  tintColor = '#080808',
}: {
  topOpacity?: number;
  midOpacity?: number;
  bottomOpacity?: number;
  tintColor?: string;
}) {
  const id = useSvgId('scrim');

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={tintColor} stopOpacity={topOpacity} />
            <Stop offset="48%" stopColor={tintColor} stopOpacity={midOpacity} />
            <Stop offset="100%" stopColor={tintColor} stopOpacity={bottomOpacity} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

export function AmbientGlow({
  color = '#FF6A00',
  opacity = 0.16,
  cx = '50%',
  cy = '50%',
  r = '50%',
}: {
  color?: string;
  opacity?: number;
  cx?: string;
  cy?: string;
  r?: string;
}) {
  const id = useSvgId('glow');

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%">
        <Defs>
          <RadialGradient id={id} cx={cx} cy={cy} r={r}>
            <Stop offset="0%" stopColor={color} stopOpacity={opacity} />
            <Stop offset="55%" stopColor={color} stopOpacity={opacity * 0.35} />
            <Stop offset="100%" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

export function WarmBannerGradient({
  startColor = '#FF7A1A',
  endColor = '#E65300',
}: {
  startColor?: string;
  endColor?: string;
}) {
  const id = useSvgId('banner');

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={startColor} stopOpacity={1} />
            <Stop offset="100%" stopColor={endColor} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
