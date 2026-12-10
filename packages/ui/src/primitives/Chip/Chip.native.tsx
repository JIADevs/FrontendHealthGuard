import { Pressable, Text, View } from 'react-native';
import { DrawnCheck } from '../../motion/motion.native';
import { radii, nativeFont } from '../../tokens/tokens';
import { useAppTheme } from '../../tokens/ThemeProvider';
import { toneColors } from '../../tokens/tones';
import type { ChipProps } from './Chip.types';
import { toneFromColor, OPTION_HEIGHT } from './chipStyle';

// Ancho del ✓ (14) + el `gap: 5` de `base`: si cambia uno, cambia el otro.
const CHECK_SLOT = 19;

export function Chip({
  label,
  tone,
  color = 'default',
  variant = 'tag',
  icon,
  size = 'default',
  selected = false,
  selectionMode = 'multiple',
  onPress,
}: ChipProps) {
  const t = useAppTheme();
  const c = toneColors(tone ?? toneFromColor[color], t.mode);
  const isOption = variant === 'option';
  const compact = size === 'compact' && !isOption;

  const container = isOption
    ? {
        // A + C `.pick`: radio 10, borde 1 px `#D0D5DD`; elegido con borde azul y fondo de selección.
        minHeight: OPTION_HEIGHT,
        // Mismo ancho elegido o no: sin ícono, el lugar del ✓ (14 + 5 de separación) va repartido a los lados
        paddingHorizontal: selected || icon ? 14 : 14 + CHECK_SLOT / 2,
        borderRadius: radii.selector,
        borderWidth: 1,
        borderColor: selected ? t.brand.solid : t.border.input,
        backgroundColor: selected ? t.brand.tint : t.surface.bgCard,
      }
    : {
        minHeight: compact ? 28 : undefined,
        paddingHorizontal: 9,
        paddingVertical: compact ? 0 : 5,
        borderRadius: radii.full,
        // Seleccionado (filtros v1): relleno con el color del tono y texto blanco
        backgroundColor: selected ? c.fg : c.bg,
      };

  const fg = isOption ? (selected ? t.brand.text : t.text.label) : selected ? t.text.onSolid : c.fg;

  const content = (
    <>
      {/* A + C: el ícono se vuelve ✓ dibujado y pasa a azul, sin rebote */}
      {isOption && selected ? <DrawnCheck size={14} color={fg} /> : icon}
      <Text style={{ color: fg, fontSize: isOption ? 13 : 12, fontFamily: nativeFont('body', isOption ? 500 : 600), fontVariant: ['tabular-nums'] }}>{label}</Text>
    </>
  );

  const base = { ...container, flexDirection: 'row' as const, alignItems: 'center' as const, gap: 5, alignSelf: 'flex-start' as const };

  if (onPress) {
    return (
      <View style={{ alignSelf: 'flex-start' }}>
        <Pressable
          style={({ pressed }) => [base, pressed && { transform: [{ scale: 0.97 }] }]}
          onPress={onPress}
          accessibilityRole={isOption ? (selectionMode === 'single' ? 'radio' : 'checkbox') : 'button'}
          accessibilityState={isOption ? { checked: selected } : { selected }}
        >
          {content}
        </Pressable>
      </View>
    );
  }
  return <View style={base}>{content}</View>;
}
