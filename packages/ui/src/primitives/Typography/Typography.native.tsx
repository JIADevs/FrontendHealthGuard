import { Text, StyleSheet } from 'react-native';
import { fontSize, nativeFont } from '../../tokens/tokens';
import { useAppTheme } from '../../tokens/ThemeProvider';
import type { TypographyProps, TypographyVariant, TypographyColor } from './Typography.types';

// ─── Variant → style ─────────────────────────────────────────────────────────

// v3 (MASTER §5): una familia, Inter. Display 600 solo en títulos de pantalla, de hoja y números
// grandes; el resto 600 / 500 / 400 en 11 · 13 · 15 · 16 · 18. El peso lo define la familia cargada.
const display = { fontFamily: nativeFont('display', 600) };
const body = (w: number) => ({ fontFamily: nativeFont('body', w) });

const variantStyles = StyleSheet.create({
  /** Título de pantalla: Display 28 */
  h1:      { ...display,   fontSize: 28, lineHeight: 31, letterSpacing: -0.56 },
  /** Título de un detalle o de una hoja: Display 24 */
  h2:      { ...display,   fontSize: 24, lineHeight: 28, letterSpacing: -0.48 },
  /** Título de sección: 18/600 */
  h3:      { ...body(600), fontSize: fontSize.lg,   lineHeight: 23, letterSpacing: -0.36 },
  /** Título de tarjeta: 16/600 */
  h4:      { ...body(600), fontSize: fontSize.md,   lineHeight: 21, letterSpacing: -0.16 },
  body:    { ...body(400), fontSize: fontSize.base, lineHeight: 22 },
  bodyLg:  { ...body(400), fontSize: fontSize.md,   lineHeight: 24 },
  bodySm:  { ...body(400), fontSize: fontSize.sm,   lineHeight: 18 },
  caption: { ...body(500), fontSize: fontSize.xs,   lineHeight: 14 },
  /** Etiqueta de campo: 13/500 */
  label:   { ...body(500), fontSize: fontSize.sm,   lineHeight: 18 },
  overline:{ ...body(600), fontSize: fontSize.xs,   lineHeight: 14, textTransform: 'uppercase', letterSpacing: 0.77 },
  /** Racha y números grandes: Display 32 */
  display: { ...display,   fontSize: 32, lineHeight: 34, letterSpacing: -0.8, fontVariant: ['tabular-nums'] },
  eyebrow: { ...body(600), fontSize: fontSize.xs,   lineHeight: 14, textTransform: 'uppercase', letterSpacing: 0.77 },
  /** Nombre de ítem: 16/500 */
  data:    { ...body(500), fontSize: fontSize.md,   lineHeight: 21 },
  /** Metadatos: 13/500 con cifras tabulares */
  meta:    { ...body(500), fontSize: fontSize.sm,   lineHeight: 18, fontVariant: ['tabular-nums'] },
});

// ─── Component ────────────────────────────────────────────────────────────────

export function Typography({
  variant = 'body',
  color,
  align,
  numberOfLines,
  children,
}: TypographyProps) {
  const t = useAppTheme();

  const colorValue: Record<TypographyColor, string> = {
    default:   variant === 'label' ? t.text.label : t.text.primary,
    secondary: t.text.secondary,
    muted:     t.text.muted,
    error:     t.status.errorFg,
    success:   t.status.successFg,
    warning:   t.status.warningFg,
    inherit:   t.text.primary,
    brand:     t.brand.text,
  };

  return (
    <Text
      style={[variantStyles[variant], { color: colorValue[color ?? (variant === 'meta' ? 'secondary' : 'default')], textAlign: align }]}
      numberOfLines={numberOfLines}
    >
      {children}
    </Text>
  );
}
