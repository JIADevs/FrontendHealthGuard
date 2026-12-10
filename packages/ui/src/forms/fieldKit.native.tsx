import { useEffect } from 'react';
import { Text } from 'react-native';
import Animated, { FadeIn, FadeOut, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { AlertCircle } from 'lucide-react-native';
import { fontSize, motion, nativeFont, radii, spacing } from '../tokens/tokens';
import { useAppTheme, type ThemeContextValue } from '../tokens/ThemeProvider';

/**
 * Anatomía común de los campos A + C (`.lbl` / `.inp`): etiqueta 13/500, caja blanca de 48 px
 * con radio 12 y borde de 1 px `#D0D5DD`; error con borde de 1,5 px rojo e ícono.
 */
export const FIELD_MIN_HEIGHT = 48;

// A + C `.inp.focus` / `.inp.err.focus`: el azul y el rojo de acción al 12 %
const FOCUS_HALO = 'rgba(29, 78, 216, 0.12)';
const FOCUS_HALO_DANGER = 'rgba(217, 45, 32, 0.12)';

export function fieldBox(
  t: ThemeContextValue,
  { focused = false, error = false, disabled = false }: { focused?: boolean; error?: boolean; disabled?: boolean },
) {
  return {
    minHeight: FIELD_MIN_HEIGHT,
    borderRadius: radii.input,
    borderWidth: error ? 1.5 : 1,
    borderColor: error ? t.status.dangerSolid : focused ? t.brand.solid : t.border.input,
    backgroundColor: disabled ? t.surface.muted : t.surface.bgCard,
    // Con borde de 1,5 px el texto no se corre (A + C `.inp.err`: padding 13,5)
    paddingHorizontal: error ? 13.5 : 14,
    opacity: disabled ? 0.5 : 1,
  } as const;
}

/** Etiqueta de campo (A + C `.lbl`): 13/500 `#344054`; lo obligatorio lleva `*` rojo (`.req`). */
export function FieldLabel({ t, label, required }: { t: ThemeContextValue; label: string; required?: boolean }) {
  return (
    <Text style={{ fontSize: fontSize.sm, lineHeight: 18, fontFamily: nativeFont('body', 500), color: t.text.label }}>
      {label}
      {required ? <Text style={{ color: t.status.errorFg, fontFamily: nativeFont('body', 600) }}> *</Text> : null}
    </Text>
  );
}

/** Error bajo el campo: ícono ⓘ + texto rojo, anunciado al lector de pantalla. */
export function FieldErrorText({ t, message }: { t: ThemeContextValue; message?: string }) {
  if (!message) return null;
  return (
    // Entra con fundido en 150 ms y sale en 100 ms; sin sacudida (A + C «Campo · foco y error»).
    <Animated.View
      entering={FadeIn.duration(motion.fast)}
      exiting={FadeOut.duration(motion.instant)}
      style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 6 }}
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
    >
      <AlertCircle size={14} color={t.status.errorFg} style={{ marginTop: 2 }} />
      <Text style={{ flex: 1, fontSize: fontSize.sm, lineHeight: 18, fontFamily: nativeFont('body', 400), color: t.status.errorFg }}>
        {message}
      </Text>
    </Animated.View>
  );
}

/**
 * The same error, for fields built outside the kit (chips, pickers grouped by hand), so every
 * error on a form reads alike (formularios.md §6).
 */
export function FieldError({ message }: { message?: string }) {
  const t = useAppTheme();
  return <FieldErrorText t={t} message={message} />;
}

export const fieldTextStyle = (t: ThemeContextValue, filled: boolean) => ({
  fontSize: fontSize.base,
  fontFamily: nativeFont('body', 400),
  color: filled ? t.text.primary : t.text.muted,
});

/**
 * Foco A + C: borde azul y halo de 4 px que crece desde el borde en 150 ms, en una capa aparte
 * (nada se mueve). Con error el borde sigue rojo y el halo es rojo.
 */
export function FieldFocusRing({ t, visible, error = false }: { t: ThemeContextValue; visible: boolean; error?: boolean }) {
  const reduced = useReducedMotion();
  const opacity = useSharedValue(visible ? 1 : 0);
  useEffect(() => {
    opacity.value = reduced ? (visible ? 1 : 0) : withTiming(visible ? 1 : 0, { duration: motion.fast });
  }, [visible, reduced, opacity]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          top: error ? -1.5 : -1,
          left: error ? -1.5 : -1,
          right: error ? -1.5 : -1,
          bottom: error ? -1.5 : -1,
          borderRadius: radii.input,
          borderWidth: error ? 1.5 : 1,
          borderColor: error ? t.status.dangerSolid : t.brand.solid,
          boxShadow: `0 0 0 4px ${error ? FOCUS_HALO_DANGER : FOCUS_HALO}`,
        },
        style,
      ]}
    />
  );
}
