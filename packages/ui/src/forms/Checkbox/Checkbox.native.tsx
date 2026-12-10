import { Pressable, Text, View, StyleSheet } from 'react-native';
import { nativeFont, spacing } from '../../tokens/tokens';
import { useAppTheme } from '../../tokens/ThemeProvider';
import { DrawnCheck } from '../../motion/motion.native';
import type { CheckboxProps } from './Checkbox.types';

/**
 * Casilla A + C («Interruptor y casilla»): 22 px, radio 7, borde 1,5 px `#D0D5DD`. Marcada se
 * llena de azul y el ✓ se dibuja de un trazo; al presionar se achica a 0,9.
 */
export function Checkbox({ checked, onChange, label, disabled }: CheckboxProps) {
  const t = useAppTheme();

  const box = (pressed: boolean) => (
    <View
      style={[
        styles.box,
        checked
          ? { backgroundColor: t.brand.solid, borderColor: t.brand.solid }
          : { backgroundColor: t.surface.bgCard, borderColor: t.border.input },
        pressed && { transform: [{ scale: 0.9 }] },
        disabled && styles.disabled,
      ]}
    >
      {checked ? <DrawnCheck size={14} color={t.text.onSolid} /> : null}
    </View>
  );

  const content = (pressed: boolean) =>
    label ? (
      <View style={styles.row}>
        {box(pressed)}
        <Text style={[styles.label, { color: t.text.primary }]}>{label}</Text>
      </View>
    ) : (
      box(pressed)
    );

  // Visual-only — no touch handling, parent row controls interaction
  if (!onChange) return content(false);

  return (
    <Pressable
      onPress={() => onChange(!checked)}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: !!disabled }}
      accessibilityLabel={label}
      style={{ minHeight: 44, justifyContent: 'center' }}
    >
      {({ pressed }) => content(pressed)}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.5 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  label: { fontSize: 15, fontFamily: nativeFont('body', 500) },
});
