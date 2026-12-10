import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  cancelAnimation,
  interpolate,
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { elevation, motion, radii } from '../tokens/tokens';
import { useAppTheme } from '../tokens/ThemeProvider';

/**
 * Movimiento A + C en native (MASTER §10, DS_MOTION de la página). Todo corre con Reanimated en el hilo
 * de UI, es interrumpible y respeta el movimiento reducido del sistema.
 */

const bezier = (p: readonly [number, number, number, number]) => Easing.bezier(p[0], p[1], p[2], p[3]);
export const motionEasing = {
  out: bezier(motion.easeOut),
  in: bezier(motion.easeIn),
  standard: bezier(motion.easeStandard),
  spring: bezier(motion.easeSpring),
};

export { useReducedMotion };

/** Entrada de contenido que ya cargó: fundido de 150 ms (§6c «Cómo entra el contenido»). */
export const contentEntering = FadeIn.duration(motion.fast);

// ─── Fundido cruzado (fade through) ──────────────────────────────────────────

/**
 * *Fade through* (§2): el contenido anterior sale en 100 ms y **después** entra el nuevo
 * (150 ms; 250 ms subiendo 4 px si es una vista completa). Nunca hay dos contenidos encimados.
 * Si el valor cambia a mitad de camino, entra directo el último.
 */
export function useFadeThrough<T>(value: T, { fullView = false }: { fullView?: boolean } = {}) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);
  const latest = useRef(value);
  latest.current = value;
  const mounted = useRef(false);
  const opacity = useSharedValue(1);
  const offset = useSharedValue(0);

  const swap = () => setShown(latest.current);

  useEffect(() => {
    if (Object.is(value, shown)) {
      // A → B → A before the fade-out ended: nothing will swap, so bring the current content back
      // (it was left at opacity 0, e.g. a button with no label after a very short load).
      if (mounted.current) opacity.value = withTiming(1, { duration: motion.fast, easing: motionEasing.standard });
      return;
    }
    if (reduced) {
      setShown(value);
      return;
    }
    cancelAnimation(opacity);
    opacity.value = withTiming(0, { duration: motion.instant, easing: Easing.linear }, (finished) => {
      if (finished) runOnJS(swap)();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (reduced) {
      opacity.value = withTiming(1, { duration: motion.fast });
      return;
    }
    const duration = fullView ? motion.base : motion.fast;
    offset.value = fullView ? 4 : 0;
    opacity.value = withTiming(1, { duration, easing: motionEasing.standard });
    offset.value = withTiming(0, { duration, easing: motionEasing.standard });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: offset.value }],
  }));

  return { shown, style };
}

/** Componente del fundido cruzado: `<FadeThrough value={estado}>{(v) => …}</FadeThrough>`. */
export function FadeThrough<T>({
  value,
  fullView,
  style,
  children,
}: {
  value: T;
  fullView?: boolean;
  style?: StyleProp<ViewStyle>;
  children: (shown: T) => ReactNode;
}) {
  const { shown, style: animated } = useFadeThrough(value, { fullView });
  return <Animated.View style={[style, animated]}>{children(shown)}</Animated.View>;
}

// ─── Respuesta al toque de tarjetas y filas ──────────────────────────────────

type PressableScaleProps = Omit<PressableProps, 'style' | 'children'> & {
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/**
 * Tarjeta tocable (A + C, DS_MOTION «Tocar una tarjeta»): escala 0,98 en 100 ms, vuelve en 150 ms.
 * Con movimiento reducido no se mueve.
 */
export function PressableScale({ style, children, onPressIn, onPressOut, ...rest }: PressableScaleProps) {
  const reduced = useReducedMotion();
  const pressed = useSharedValue(0);

  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: reduced ? 1 : interpolate(pressed.value, [0, 1], [1, motion.cardPressScale]) }],
  }));

  return (
    <Pressable
      {...rest}
      onPressIn={(e) => {
        pressed.value = withTiming(1, { duration: motion.instant, easing: motionEasing.out });
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.value = withTiming(0, { duration: motion.fast, easing: motionEasing.out });
        onPressOut?.(e);
      }}
    >
      <Animated.View style={[style, animated]}>{children}</Animated.View>
    </Pressable>
  );
}

// ─── ✓ dibujado ──────────────────────────────────────────────────────────────

const AnimatedPath = Animated.createAnimatedComponent(Path);
const CHECK_LENGTH = 15;

/**
 * ✓ que se dibuja de un trazo en 180 ms (A + C: chip de opción, casilla). Reemplaza al rebote de la v2.
 * Con movimiento reducido aparece entero.
 */
export function DrawnCheck({ size = 14, color, strokeWidth = 3 }: { size?: number; color: string; strokeWidth?: number }) {
  const reduced = useReducedMotion();
  const drawn = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (!reduced) drawn.value = withTiming(1, { duration: motion.check, easing: motionEasing.out });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const props = useAnimatedProps(() => ({ strokeDashoffset: CHECK_LENGTH * (1 - drawn.value) }));
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16" accessibilityElementsHidden importantForAccessibility="no">
      <AnimatedPath
        d="M3 8.5l3.2 3.2L13 4.8"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth * (16 / size)}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={CHECK_LENGTH}
        animatedProps={props}
      />
    </Svg>
  );
}

// ─── Latido ──────────────────────────────────────────────────────────────────

/** One QRS beat at u (A + C `KINDS.line`): small bump, deep spike, rebound, tail. */
function qrs(u: number) {
  'worklet';
  if (u < -0.45 || u > 1.2) return 0;
  if (u < -0.2) return (2 * (u + 0.45)) / 0.25;
  if (u < 0) return 2 - (12 * (u + 0.2)) / 0.2;
  if (u < 0.25) return -10 + (14 * u) / 0.25;
  if (u < 0.45) return 4 - (4 * (u - 0.25)) / 0.2;
  if (u < 0.8) return 0;
  return -2 * Math.sin(((u - 0.8) / 0.4) * Math.PI);
}
const LATIDO_POINTS = 41;
const LATIDO_PASS_MS = 1450; // the page scans 44 units at ~30 units/s

/**
 * El Latido (MASTER «Mascota»): the heartbeat line that replaces the spinner while a control waits
 * for the server. Two beats run along the line; with «Reducir movimiento» it stays still.
 */
export function Latido({ height = 14, color }: { height?: number; color: string }) {
  const reduced = useReducedMotion();
  const scan = useSharedValue(reduced ? 0 : -22);
  const amp = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) return;
    amp.value = withTiming(1, { duration: 200, easing: motionEasing.out });
    scan.value = withRepeat(withTiming(22, { duration: LATIDO_PASS_MS, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(scan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
  const props = useAnimatedProps(() => {
    const c = scan.value;
    const c2 = c < 0 ? c + 22 : c - 22;
    const a = 0.8 * amp.value;
    let d = '';
    for (let i = 0; i < LATIDO_POINTS; i++) {
      const x = -14 + (28 * i) / (LATIDO_POINTS - 1);
      const y = Math.max(-9, Math.min(7, a * (qrs((x - c) / 4.5) + qrs((x - c2) / 4.5))));
      d += (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2);
    }
    return { d };
  });
  return (
    <Svg width={(height * 32) / 20} height={height} viewBox="-16 -10 32 20" accessibilityElementsHidden importantForAccessibility="no">
      <AnimatedPath animatedProps={props} fill="none" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// ─── Resaltado «esto es nuevo» ───────────────────────────────────────────────

/** Borde azul que se desvanece en 1,2 s (§1b diccionario, §6 «Acción guardada»). */
export function useHighlight(active: boolean) {
  const t = useAppTheme();
  const reduced = useReducedMotion();
  const level = useSharedValue(0);
  useEffect(() => {
    if (!active) return;
    level.value = 1;
    level.value = withTiming(0, { duration: reduced ? motion.fast : motion.highlight, easing: Easing.linear });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return useAnimatedStyle(() => ({
    position: 'absolute',
    top: -1,
    left: -1,
    right: -1,
    bottom: -1,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: t.brand.solid,
    opacity: level.value,
  }));
}

// ─── Esqueleto ───────────────────────────────────────────────────────────────

const ShimmerContext = createContext<SharedValue<number> | null>(null);

/**
 * Contenedor de esqueletos de una pantalla (§6c): un solo brillo para todos los bloques
 * (pulso suave de 1,6 s, en bucle); quieto con movimiento reducido. Anuncia la carga.
 */
export function SkeletonGroup({
  label,
  style,
  children,
}: {
  /** Texto para el lector de pantalla, por ejemplo «Cargando citas». */
  label: string;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);
  useEffect(() => {
    if (reduced) return;
    progress.value = withRepeat(withTiming(1, { duration: motion.shimmer, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(progress);
  }, [reduced, progress]);
  return (
    <ShimmerContext.Provider value={progress}>
      <View style={style} accessible accessibilityLabel={label} accessibilityState={{ busy: true }}>
        {children}
      </View>
    </ShimmerContext.Provider>
  );
}

/** Bloque del esqueleto: mismo tamaño y radio que el contenido real, color `border`. */
export function Skeleton({
  width = '100%',
  height = 14,
  radius = 6,
  style,
}: {
  width?: number | `${number}%`;
  height?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const t = useAppTheme();
  const progress = useContext(ShimmerContext);
  const animated = useAnimatedStyle(() => ({
    opacity: progress ? interpolate(progress.value, [0, 0.5, 1], [1, 0.55, 1]) : 1,
  }));
  return (
    <Animated.View
      style={[{ width, height, borderRadius: radius, backgroundColor: t.border.default }, style, animated]}
    />
  );
}

/**
 * Esqueleto sin parpadeo: si llegó a mostrarse, dura al menos 400 ms (A + C). Devuelve `true`
 * mientras hay que dibujarlo.
 * shortcut: aparece de inmediato; A + C pide esperar 200 ms, pero las pantallas caen al contenido
 * (o al vacío) cuando esto es `false`. Hace falta un estado en blanco por pantalla (módulos).
 */
export function useSkeletonVisible(loading: boolean, minimumMs: number = motion.skeletonMin) {
  const [visible, setVisible] = useState(loading);
  const shownAt = useRef<number | null>(loading ? Date.now() : null);
  useEffect(() => {
    if (loading) {
      if (shownAt.current === null) shownAt.current = Date.now();
      setVisible(true);
      return;
    }
    if (shownAt.current === null) {
      setVisible(false);
      return;
    }
    const remaining = Math.max(0, minimumMs - (Date.now() - shownAt.current));
    const timer = setTimeout(() => {
      shownAt.current = null;
      setVisible(false);
    }, remaining);
    return () => clearTimeout(timer);
  }, [loading, minimumMs]);
  return visible;
}

/** Tarjeta de esqueleto (radio 18, superficie de tarjeta A + C) con líneas de 70 % y 45 %. */
export function SkeletonCard({
  tile = true,
  lines = 2,
  action = false,
  edge,
  style,
}: {
  tile?: boolean;
  lines?: number;
  /** Reserva el bloque de un botón a la derecha («Tomar», «Hacer»). */
  action?: boolean;
  /** Borde izquierdo de 6 px (filas del calendario), siempre en gris. */
  edge?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const t = useAppTheme();
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          padding: 14,
          borderRadius: radii.cardTight,
          borderWidth: 1,
          borderLeftWidth: edge ? 6 : 1,
          borderColor: elevation.cardBorder,
          boxShadow: elevation.card,
          backgroundColor: t.surface.bgCard,
        },
        style,
      ]}
    >
      {tile ? <Skeleton width={40} height={40} radius={12} /> : null}
      <View style={{ flex: 1, gap: 8 }}>
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton key={i} width={i === 0 ? '70%' : '45%'} height={i === 0 ? 14 : 12} />
        ))}
      </View>
      {action ? <Skeleton width={84} height={44} radius={12} /> : null}
    </View>
  );
}
