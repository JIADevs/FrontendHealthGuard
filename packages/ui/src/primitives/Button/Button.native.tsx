import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { motion, radii, spacing, fontSize, nativeFont } from '../../tokens/tokens';
import { useAppTheme, type ThemeContextValue } from '../../tokens/ThemeProvider';
import { FadeThrough, motionEasing, useReducedMotion } from '../../motion/motion.native';
import type { ButtonProps, ButtonVariant, ButtonSize } from './Button.types';

const minHeightBySize: Record<ButtonSize, number> = { sm: 44, md: 48, lg: 52 };
const paddingHorizontalBySize: Record<ButtonSize, number> = { sm: spacing[4], md: spacing[5], lg: spacing[6] };
const fontSizeBySize: Record<ButtonSize, number> = { sm: 14, md: fontSize.base, lg: fontSize.base };

type VariantColors = { bg: string; fg: string; border?: string };

/** v3 (MASTER §7): un solo color de acción. `success` y `streak` quedan como alias del primario. */
function colorsFor(t: ThemeContextValue, variant: ButtonVariant): VariantColors {
  switch (variant) {
    case 'primary':
    case 'success':
    case 'streak':    return { bg: t.brand.solid, fg: t.text.onSolid };
    case 'danger':    return { bg: t.status.dangerSolid, fg: t.text.onSolid };
    case 'secondary':
    case 'ghost':     return { bg: t.surface.bgCard, fg: t.text.label, border: t.border.button };
  }
}

/**
 * Botón v3 (A + C, MASTER §7 y §10):
 * - Presionado: escala 0,97 y −8 % de brillo (100 ms al bajar, 150 ms al soltar). Solo `transform` y `opacity`.
 * - Cargando: el texto pasa a gerundio con fundido; el ancho no cambia. Bloqueado pero con su color.
 * - Deshabilitado: opacidad 0,5.
 * Con movimiento reducido el presionado cambia sin animar.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  loadingLabel,
  icon,
  iconPosition = 'start',
  accessibilityLabel,
  onPress,
}: ButtonProps) {
  const t = useAppTheme();
  const reduced = useReducedMotion();
  const c = colorsFor(t, variant);
  const blocked = disabled || loading;
  // Muchas pantallas pasan `disabled={isPending}` junto con `loading`: cargando nunca se ve deshabilitado.
  const dimmed = disabled && !loading;
  const radius = size === 'sm' ? radii.md : radii.button;
  const minHeight = minHeightBySize[size];

  const press = useSharedValue(0);
  const fillStyle = useAnimatedStyle(() => ({ transform: [{ scale: 1 - (1 - motion.pressScale) * press.value }] }));
  const shadeStyle = useAnimatedStyle(() => ({ opacity: press.value * 0.08 }));
  const pressTo = (to: number, duration: number) => {
    press.value = reduced ? to : withTiming(to, { duration, easing: to > 0 ? motionEasing.out : motionEasing.standard });
  };

  // Ancho estable al cargar: se fija el ancho que tenía con su texto normal.
  const [restWidth, setRestWidth] = useState<number | undefined>(undefined);

  const content = (isLoading: boolean) => {
    const label = isLoading && loadingLabel ? loadingLabel : children;
    const text =
      typeof label === 'string' ? (
        <Text style={[styles.label, { color: c.fg, fontSize: fontSizeBySize[size] }]} numberOfLines={1}>
          {label}
        </Text>
      ) : (
        label
      );
    return (
      <View style={styles.row}>
        {isLoading ? <ActivityIndicator size="small" color={c.fg} /> : iconPosition === 'start' ? icon : null}
        {text}
        {!isLoading && iconPosition === 'end' ? icon : null}
      </View>
    );
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={blocked}
      onPressIn={() => pressTo(1, motion.instant)}
      onPressOut={() => pressTo(0, motion.fast)}
      onLayout={(e) => {
        if (!loading) setRestWidth(e.nativeEvent.layout.width);
      }}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: blocked, busy: loading }}
      style={{
        minHeight,
        alignSelf: fullWidth ? 'stretch' : undefined,
        minWidth: loading && !fullWidth ? restWidth : undefined,
        opacity: dimmed ? 0.5 : 1,
      }}
    >
      <Animated.View
        style={[
          styles.fill,
          {
            minHeight,
            backgroundColor: c.bg,
            borderRadius: radius,
            borderWidth: c.border ? 1 : 0,
            borderColor: c.border ?? 'transparent',
            paddingHorizontal: paddingHorizontalBySize[size],
          },
          fillStyle,
        ]}
      >
        {/* −8 % de brillo al presionar */}
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.shade, { borderRadius: radius }, shadeStyle]} />
        <FadeThrough value={loading}>{content}</FadeThrough>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[2],
  },
  shade: { backgroundColor: '#000' },
  label: { fontFamily: nativeFont('body', 600) },
});
