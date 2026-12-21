import { useEffect, useRef, type ReactNode } from 'react';
import {
  Pressable,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

type ScalePressableProps = PressableProps & {
  scaleTo?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
  wrapperStyle?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/**
 * Tactile spring-scale button/card that keeps all NativeWind `className`
 * styles on a real React Native `Pressable` (since `Animated.createAnimatedComponent`
 * is not registered in NativeWind's `interopComponents`).
 *
 * Use `wrapperStyle` when the outer animated box needs layout rules such as
 * `position: 'absolute'`, `flex: 1`, `width: '31%'`, or outer margins.
 */
export function ScalePressable({
  scaleTo = 0.96,
  onPressIn,
  onPressOut,
  className,
  style,
  wrapperStyle,
  children,
  ...rest
}: ScalePressableProps) {
  const scale = useSharedValue(1);
  const reducedMotion = useReducedMotion();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[wrapperStyle, animatedStyle]}>
      <Pressable
        {...rest}
        className={className}
        style={style}
        onPressIn={(event) => {
          if (!reducedMotion) {
            scale.set(withSpring(scaleTo, { damping: 16, stiffness: 320 }));
          }
          onPressIn?.(event);
        }}
        onPressOut={(event) => {
          if (!reducedMotion) {
            scale.set(withSpring(1, { damping: 14, stiffness: 260 }));
          }
          onPressOut?.(event);
        }}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

type FadeInViewProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  offsetY?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
  wrapperStyle?: StyleProp<ViewStyle>;
};

/**
 * Smooth entrance wrapper that keeps NativeWind `className` strictly on an
 * inner plain `View` so Tailwind classes are never dropped.
 */
export function FadeInView({
  children,
  delay = 0,
  duration = 320,
  offsetY = 12,
  className,
  style,
  wrapperStyle,
}: FadeInViewProps) {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : offsetY);

  useEffect(() => {
    if (reducedMotion) {
      opacity.set(1);
      translateY.set(0);
      return;
    }

    opacity.set(
      withDelay(
        delay,
        withTiming(1, { duration, easing: Easing.out(Easing.cubic) }),
      ),
    );
    translateY.set(
      withDelay(
        delay,
        withTiming(0, {
          duration: duration + 50,
          easing: Easing.out(Easing.cubic),
        }),
      ),
    );
  }, [delay, duration, opacity, reducedMotion, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[wrapperStyle, animatedStyle]}>
      {className || style ? (
        <View className={className} style={style}>
          {children}
        </View>
      ) : (
        children
      )}
    </Animated.View>
  );
}

type LiveDotProps = {
  color?: string;
  size?: number;
  active?: boolean;
};

export function LiveDot({
  color = '#34D399',
  size = 8,
  active = true,
}: LiveDotProps) {
  const reducedMotion = useReducedMotion();
  const ringScale = useSharedValue(1);
  const ringOpacity = useSharedValue(active ? 0.6 : 0);

  useEffect(() => {
    if (!active || reducedMotion) {
      cancelAnimation(ringScale);
      cancelAnimation(ringOpacity);
      ringScale.set(1);
      ringOpacity.set(0);
      return;
    }

    ringScale.set(
      withRepeat(
        withSequence(
          withTiming(2.15, { duration: 1400, easing: Easing.out(Easing.ease) }),
          withTiming(1, { duration: 0 }),
        ),
        -1,
        false,
      ),
    );
    ringOpacity.set(
      withRepeat(
        withSequence(
          withTiming(0, { duration: 1400, easing: Easing.out(Easing.ease) }),
          withTiming(0.65, { duration: 0 }),
        ),
        -1,
        false,
      ),
    );

    return () => {
      cancelAnimation(ringScale);
      cancelAnimation(ringOpacity);
    };
  }, [active, reducedMotion, ringOpacity, ringScale]);

  const haloStyle = useAnimatedStyle(() => ({
    opacity: ringOpacity.value,
    transform: [{ scale: ringScale.value }],
  }));

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: color,
          },
          haloStyle,
        ]}
      />
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        }}
      />
    </View>
  );
}

type BreathingFloatProps = {
  children: ReactNode;
  distance?: number;
  duration?: number;
  wrapperStyle?: StyleProp<ViewStyle>;
};

export function BreathingFloat({
  children,
  distance = 4,
  duration = 2600,
  wrapperStyle,
}: BreathingFloatProps) {
  const reducedMotion = useReducedMotion();
  const offset = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) {
      cancelAnimation(offset);
      offset.set(0);
      return;
    }

    offset.set(
      withRepeat(
        withSequence(
          withTiming(-distance, { duration, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      ),
    );

    return () => cancelAnimation(offset);
  }, [distance, duration, offset, reducedMotion]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.value }],
  }));

  return (
    <Animated.View style={[wrapperStyle, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

export function TypingDots({ color = '#FF6A00' }: { color?: string }) {
  const reducedMotion = useReducedMotion();
  const d1 = useSharedValue(0);
  const d2 = useSharedValue(0);
  const d3 = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) return;

    const animateDot = (target: typeof d1, startDelay: number) => {
      target.set(
        withDelay(
          startDelay,
          withRepeat(
            withSequence(
              withTiming(-5, { duration: 280, easing: Easing.out(Easing.quad) }),
              withTiming(0, { duration: 280, easing: Easing.in(Easing.quad) }),
              withTiming(0, { duration: 240 }),
            ),
            -1,
            false,
          ),
        ),
      );
    };

    animateDot(d1, 0);
    animateDot(d2, 140);
    animateDot(d3, 280);

    return () => {
      cancelAnimation(d1);
      cancelAnimation(d2);
      cancelAnimation(d3);
    };
  }, [d1, d2, d3, reducedMotion]);

  const s1 = useAnimatedStyle(() => ({ transform: [{ translateY: d1.value }] }));
  const s2 = useAnimatedStyle(() => ({ transform: [{ translateY: d2.value }] }));
  const s3 = useAnimatedStyle(() => ({ transform: [{ translateY: d3.value }] }));

  const dotBase = {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: color,
  };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, height: 18 }}>
      <Animated.View style={[dotBase, s1, { opacity: 0.9 }]} />
      <Animated.View style={[dotBase, s2, { opacity: 0.7 }]} />
      <Animated.View style={[dotBase, s3, { opacity: 0.5 }]} />
    </View>
  );
}

export function PopOnChange({
  value,
  children,
  className,
  style,
  wrapperStyle,
}: {
  value: string | number;
  children: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
  wrapperStyle?: StyleProp<ViewStyle>;
}) {
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const previousValue = useRef(value);

  useEffect(() => {
    if (previousValue.current === value) return;
    previousValue.current = value;
    if (reducedMotion) return;

    scale.set(
      withSequence(
        withSpring(1.32, { damping: 9, stiffness: 420 }),
        withSpring(1, { damping: 12, stiffness: 260 }),
      ),
    );
  }, [reducedMotion, scale, value]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[wrapperStyle, animatedStyle]}>
      {className || style ? (
        <View className={className} style={style}>
          {children}
        </View>
      ) : (
        children
      )}
    </Animated.View>
  );
}

export function AnimatedToggleKnob({
  active,
  activeColor = '#34D399',
  inactiveColor = '#525252',
  trackActiveBg = 'rgba(52, 211, 153, 0.22)',
  trackInactiveBg = 'rgba(136, 135, 131, 0.22)',
}: {
  active: boolean;
  activeColor?: string;
  inactiveColor?: string;
  trackActiveBg?: string;
  trackInactiveBg?: string;
}) {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) {
      progress.set(active ? 1 : 0);
      return;
    }
    progress.set(withSpring(active ? 1 : 0, { damping: 16, stiffness: 280 }));
  }, [active, progress, reducedMotion]);

  const knobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * 18 }],
  }));

  return (
    <View
      style={{
        width: 44,
        height: 26,
        borderRadius: 13,
        padding: 3,
        justifyContent: 'center',
        backgroundColor: active ? trackActiveBg : trackInactiveBg,
      }}
    >
      <Animated.View
        style={[
          {
            width: 20,
            height: 20,
            borderRadius: 10,
            backgroundColor: active ? activeColor : inactiveColor,
            shadowColor: active ? activeColor : '#000',
            shadowOpacity: active ? 0.35 : 0.12,
            shadowRadius: 4,
            shadowOffset: { width: 0, height: 1 },
            elevation: 2,
          },
          knobStyle,
        ]}
      />
    </View>
  );
}

export function AnimatedRotateIcon({
  stateKey,
  children,
}: {
  stateKey: string;
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);
  const prevKey = useRef(stateKey);

  useEffect(() => {
    if (prevKey.current === stateKey) return;
    prevKey.current = stateKey;
    if (reducedMotion) return;

    rotation.set(-90);
    scale.set(0.72);
    rotation.set(withSpring(0, { damping: 13, stiffness: 240 }));
    scale.set(withSpring(1, { damping: 12, stiffness: 260 }));
  }, [reducedMotion, rotation, scale, stateKey]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }, { scale: scale.value }],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
}

export function getDiscountPercent(price: number, previousPrice?: number) {
  if (!previousPrice || previousPrice <= price || previousPrice <= 0) return null;
  return Math.round(((previousPrice - price) / previousPrice) * 100);
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

export function formatTimeNow() {
  return new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
