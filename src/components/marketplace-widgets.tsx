import { Link } from 'expo-router';
import { useEffect, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { useId } from 'react';
import { formatCurrency, type DeliveryStatus } from '../types/marketplace';
import { Icon, type IconName } from './icon';
import { LiveDot, PopOnChange, ScalePressable } from './motion';

function useSvgId(prefix: string) {
  const raw = useId();
  return `${prefix}-${raw.replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

/**
 * Stylized vector neighborhood map inspired by Uber / 99Pop driver radar.
 * Adapts cleanly between dark obsidian map and light daytime street map.
 */
export function CourierRadarMap({
  online,
  dark,
  children,
}: {
  online: boolean;
  dark: boolean;
  children?: ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const pulse = useSharedValue(1);
  const pulseOpacity = useSharedValue(online ? 0.5 : 0);
  const fadeId = useSvgId('mapfade');

  useEffect(() => {
    if (!online || reducedMotion) {
      cancelAnimation(pulse);
      cancelAnimation(pulseOpacity);
      pulse.set(1);
      pulseOpacity.set(0);
      return;
    }

    pulse.set(
      withRepeat(
        withSequence(
          withTiming(2.4, { duration: 2200, easing: Easing.out(Easing.cubic) }),
          withTiming(1, { duration: 0 }),
        ),
        -1,
        false,
      ),
    );
    pulseOpacity.set(
      withRepeat(
        withSequence(
          withTiming(0, { duration: 2200, easing: Easing.out(Easing.cubic) }),
          withTiming(0.45, { duration: 0 }),
        ),
        -1,
        false,
      ),
    );

    return () => {
      cancelAnimation(pulse);
      cancelAnimation(pulseOpacity);
    };
  }, [online, pulse, pulseOpacity, reducedMotion]);

  const radarRingStyle = useAnimatedStyle(() => ({
    opacity: pulseOpacity.value,
    transform: [{ scale: pulse.value }],
  }));

  const bg = dark ? '#111315' : '#EFECE6';
  const block = dark ? '#181B1F' : '#E5E1D8';
  const park = dark ? '#14221B' : '#DCEADF';
  const roadMain = dark ? '#252930' : '#FFFFFF';
  const roadMinor = dark ? '#1D2025' : '#F6F4EF';
  const routeStroke = online ? '#FF6A00' : dark ? '#555555' : '#A8A59E';

  return (
    <View
      className={`relative h-[196px] overflow-hidden rounded-[24px] border ${
        online
          ? dark
            ? 'border-emerald-500/25'
            : 'border-emerald-300/60'
          : dark
            ? 'border-white/[0.08]'
            : 'border-[#E5E2DC]'
      }`}
      style={{
        backgroundColor: bg,
        shadowColor: dark ? '#000' : '#000',
        shadowOpacity: dark ? 0.25 : 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
      }}
    >
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%" viewBox="0 0 380 200" preserveAspectRatio="xMidYMid slice">
          <Defs>
            <LinearGradient id={fadeId} x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor={bg} stopOpacity={0.2} />
              <Stop offset="62%" stopColor={bg} stopOpacity={0.05} />
              <Stop offset="100%" stopColor={bg} stopOpacity={0.86} />
            </LinearGradient>
          </Defs>

          {/* City blocks */}
          <Rect x="16" y="18" width="68" height="44" rx="6" fill={block} />
          <Rect x="102" y="16" width="84" height="46" rx="6" fill={park} />
          <Rect x="206" y="18" width="76" height="44" rx="6" fill={block} />
          <Rect x="300" y="14" width="64" height="48" rx="6" fill={block} />
          <Rect x="22" y="80" width="62" height="58" rx="6" fill={block} />
          <Rect x="104" y="82" width="82" height="56" rx="6" fill={block} />
          <Rect x="206" y="82" width="76" height="56" rx="6" fill={block} />
          <Rect x="300" y="82" width="64" height="56" rx="6" fill={park} />
          <Rect x="16" y="156" width="86" height="36" rx="6" fill={block} />
          <Rect x="270" y="156" width="96" height="36" rx="6" fill={block} />

          {/* Minor roads */}
          <Line x1="94" y1="0" x2="94" y2="200" stroke={roadMinor} strokeWidth="6" />
          <Line x1="291" y1="0" x2="291" y2="200" stroke={roadMinor} strokeWidth="6" />
          <Line x1="0" y1="147" x2="380" y2="147" stroke={roadMinor} strokeWidth="6" />

          {/* Major avenues */}
          <Line x1="0" y1="71" x2="380" y2="71" stroke={roadMain} strokeWidth="10" />
          <Line x1="196" y1="0" x2="196" y2="200" stroke={roadMain} strokeWidth="10" />

          {/* Stylized local route arc */}
          <Path
            d="M 88 120 Q 145 71 196 71 T 292 52"
            stroke={routeStroke}
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
            fill="none"
            opacity={online ? 0.78 : 0.4}
          />
          <Circle cx="88" cy="120" r="4" fill={online ? '#FF6A00' : '#888783'} opacity={0.85} />
          <Circle cx="292" cy="52" r="4.5" fill={online ? '#10B981' : '#888783'} opacity={0.9} />

          {/* Soft bottom scrim for overlaid controls */}
          <Rect x="0" y="0" width="380" height="200" fill={`url(#${fadeId})`} />
        </Svg>
      </View>

      {/* Top status badge */}
      <View className="flex-row items-center justify-between px-3.5 pt-3.5">
        <View
          className={`flex-row items-center gap-2 rounded-full border px-3 py-1.5 ${
            dark
              ? 'border-white/10 bg-[#0C0C0E]/85'
              : 'border-black/[0.06] bg-white/90'
          }`}
        >
          <LiveDot
            color={online ? '#10B981' : '#888783'}
            size={7}
            active={online}
          />
          <Text
            className={`text-[10px] font-bold tracking-wide ${
              dark ? 'text-white' : 'text-[#242424]'
            }`}
          >
            {online ? 'Online na sua região' : 'Radar em pausa'}
          </Text>
        </View>
        <View
          className={`h-8 w-8 items-center justify-center rounded-full border ${
            dark
              ? 'border-white/10 bg-[#0C0C0E]/85'
              : 'border-black/[0.06] bg-white/90'
          }`}
        >
          <Icon
            name="navigation"
            size={14}
            color={online ? '#FF6A00' : dark ? '#9B978E' : '#777777'}
          />
        </View>
      </View>

      {/* Center pulsing courier beacon */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 52,
          alignItems: 'center',
          justifyContent: 'center',
          height: 76,
        }}
      >
        <Animated.View
          style={[
            {
              position: 'absolute',
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: online ? '#10B981' : '#888783',
            },
            radarRingStyle,
          ]}
        />
        <View
          style={{
            width: 34,
            height: 34,
            borderRadius: 17,
            backgroundColor: online ? '#10B981' : dark ? '#3A3A3A' : '#9C9A93',
            borderWidth: 3,
            borderColor: dark ? '#0C0C0E' : '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: online ? '#10B981' : '#000',
            shadowOpacity: online ? 0.5 : 0.15,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 2 },
            elevation: 4,
          }}
        >
          <Icon name="navigation" size={14} color="#FFFFFF" strokeWidth={2.3} />
        </View>
      </View>

      {children ? (
        <View className="mt-auto px-3.5 pb-3.5">{children}</View>
      ) : null}
    </View>
  );
}

/**
 * Sticky floating bag bar inspired by iFood / Uber Eats.
 * Appears smoothly when the customer has items in their cart.
 */
export function FloatingCartBar({
  itemCount,
  subtotal,
  dark,
}: {
  itemCount: number;
  subtotal: number;
  dark: boolean;
}) {
  if (itemCount <= 0) return null;

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        left: 16,
        right: 16,
        bottom: 12,
      }}
    >
      <Link href="/cart" asChild>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Ver sacola com ${itemCount} ${itemCount === 1 ? 'item' : 'itens'}`}
          className="h-14 flex-row items-center justify-between rounded-2xl bg-accent px-4 active:opacity-90"
          style={{
            shadowColor: '#FF6A00',
            shadowOpacity: dark ? 0.48 : 0.36,
            shadowRadius: 14,
            shadowOffset: { width: 0, height: 5 },
            elevation: 7,
          }}
        >
          <View className="flex-row items-center">
            <PopOnChange value={itemCount}>
              <View className="h-7 min-w-[28px] items-center justify-center rounded-lg bg-white/20 px-1.5">
                <Text className="text-xs font-black text-white">
                  {itemCount}
                </Text>
              </View>
            </PopOnChange>
            <Text className="ml-3 text-sm font-bold text-white">
              Ver sacola
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            <PopOnChange value={subtotal}>
              <Text className="text-sm font-black text-white">
                {formatCurrency(subtotal)}
              </Text>
            </PopOnChange>
            <Icon name="arrow-right" size={16} color="#FFFFFF" strokeWidth={2.2} />
          </View>
        </Pressable>
      </Link>
    </View>
  );
}

/**
 * Horizontal order progress stepper inspired by iFood / Uber Eats tracking.
 */
const orderSteps: { key: DeliveryStatus; label: string }[] = [
  { key: 'available', label: 'Retirada' },
  { key: 'accepted', label: 'Em rota' },
  { key: 'delivered', label: 'Entregue' },
];

export function OrderProgressStepper({
  status,
  dark,
}: {
  status: DeliveryStatus;
  dark: boolean;
}) {
  const activeIdx = status === 'delivered' ? 2 : status === 'accepted' ? 1 : 0;

  return (
    <View className="mt-3 pt-3">
      <View className="flex-row items-center">
        {orderSteps.map((step, idx) => {
          const reached = idx <= activeIdx;
          const isCurrent = idx === activeIdx && status !== 'delivered';
          const barActive = idx < activeIdx;

          return (
            <View
              key={step.key}
              className="flex-1 flex-row items-center"
              style={idx === orderSteps.length - 1 ? { flex: 0 } : undefined}
            >
              <View
                className={`h-2.5 w-2.5 rounded-full ${
                  status === 'delivered'
                    ? 'bg-emerald-500'
                    : reached
                      ? 'bg-accent'
                      : dark
                        ? 'bg-white/15'
                        : 'bg-[#DCD9D2]'
                }`}
                style={
                  isCurrent
                    ? {
                        shadowColor: '#FF6A00',
                        shadowOpacity: 0.7,
                        shadowRadius: 6,
                        shadowOffset: { width: 0, height: 0 },
                      }
                    : undefined
                }
              />
              {idx < orderSteps.length - 1 ? (
                <View
                  className={`mx-1 h-[2px] flex-1 rounded-full ${
                    status === 'delivered'
                      ? 'bg-emerald-500/70'
                      : barActive
                        ? 'bg-accent'
                        : dark
                          ? 'bg-white/10'
                          : 'bg-[#E5E2DC]'
                  }`}
                />
              ) : null}
            </View>
          );
        })}
      </View>
      <View className="mt-1.5 flex-row items-center justify-between">
        {orderSteps.map((step, idx) => {
          const reached = idx <= activeIdx;
          return (
            <Text
              key={step.key}
              className={`text-[9px] font-semibold ${
                reached
                  ? status === 'delivered'
                    ? dark
                      ? 'text-emerald-300'
                      : 'text-emerald-700'
                    : dark
                      ? 'text-orange-200'
                      : 'text-[#C24B00]'
                  : dark
                    ? 'text-muted'
                    : 'text-[#888888]'
              }`}
            >
              {step.label}
            </Text>
          );
        })}
      </View>
    </View>
  );
}

/**
 * Compact stat tile used in courier & merchant dashboards (real derived values only).
 */
export function MetricTile({
  icon,
  label,
  value,
  accentColor = '#FF6A00',
  dark,
}: {
  icon: IconName;
  label: string;
  value: string | number;
  accentColor?: string;
  dark: boolean;
}) {
  return (
    <View
      className={`flex-1 rounded-[18px] border p-3.5 ${
        dark ? 'border-white/[0.08] bg-card' : 'border-[#E9E6DF] bg-white'
      }`}
      style={
        dark
          ? undefined
          : {
              shadowColor: '#000',
              shadowOpacity: 0.04,
              shadowRadius: 8,
              shadowOffset: { width: 0, height: 2 },
              elevation: 2,
            }
      }
    >
      <View
        className="mb-2.5 h-8 w-8 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${accentColor}1A` }}
      >
        <Icon name={icon} size={15} color={accentColor} />
      </View>
      <Text
        className={`text-[20px] font-extrabold tracking-tight ${
          dark ? 'text-white' : 'text-[#242424]'
        }`}
      >
        {value}
      </Text>
      <Text
        numberOfLines={1}
        className={`mt-0.5 text-[10px] font-medium ${
          dark ? 'text-muted' : 'text-[#777777]'
        }`}
      >
        {label}
      </Text>
    </View>
  );
}

/**
 * Compact value chip strip inspired by iFood home benefits.
 */
export function ValueBadgePill({
  icon,
  title,
  subtitle,
  tint,
  dark,
  onPress,
}: {
  icon: IconName;
  title: string;
  subtitle: string;
  tint: string;
  dark: boolean;
  onPress?: () => void;
}) {
  const inner = (
    <View
      className={`flex-row items-center rounded-2xl border px-3.5 py-2.5 ${
        dark ? 'border-white/[0.08] bg-card' : 'border-[#E9E6DF] bg-white'
      }`}
      style={
        dark
          ? undefined
          : {
              shadowColor: '#000',
              shadowOpacity: 0.04,
              shadowRadius: 6,
              shadowOffset: { width: 0, height: 2 },
              elevation: 1,
            }
      }
    >
      <View
        className="h-8 w-8 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${tint}1F` }}
      >
        <Icon name={icon} size={15} color={tint} />
      </View>
      <View className="ml-2.5">
        <Text
          className={`text-[11px] font-bold ${
            dark ? 'text-white' : 'text-[#242424]'
          }`}
        >
          {title}
        </Text>
        <Text
          className={`text-[9px] ${dark ? 'text-muted' : 'text-[#777777]'}`}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  );

  if (!onPress) return inner;

  return (
    <ScalePressable scaleTo={0.95} accessibilityRole="button" onPress={onPress}>
      {inner}
    </ScalePressable>
  );
}
