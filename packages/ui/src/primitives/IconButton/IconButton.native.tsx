import { Pressable, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { motion, nativeFont } from '../../tokens/tokens';
import { useAppTheme } from '../../tokens/ThemeProvider';
import type { IconButtonProps } from './IconButton.types';

const SIZE = 44;

export function IconButton({ icon, accessibilityLabel, tone = 'neutral', badge, disabled = false, onPress }: IconButtonProps) {
  const t = useAppTheme();
  const showBadge = badge === true || (typeof badge === 'number' && badge > 0);
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={typeof badge === 'number' && badge > 0 ? `${accessibilityLabel}, ${badge}` : accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => ({
        width: SIZE,
        height: SIZE,
        borderRadius: SIZE / 2,
        alignItems: 'center',
        justifyContent: 'center',
        // A + C: blanco con borde; al presionar, escala 0,94 con fondo gris
        backgroundColor: tone === 'tint' || pressed ? t.surface.muted : tone === 'ghost' ? 'transparent' : t.surface.bgCard,
        borderWidth: tone === 'neutral' ? 1 : 0,
        borderColor: t.border.default,
        transform: [{ scale: pressed ? motion.iconPressScale : 1 }],
        opacity: disabled ? 0.5 : 1,
      })}
    >
      {icon}
      {showBadge ? (
        <View
          style={{
            position: 'absolute',
            top: typeof badge === 'number' ? 2 : 8,
            right: typeof badge === 'number' ? 2 : 9,
            minWidth: typeof badge === 'number' ? 18 : 10,
            height: typeof badge === 'number' ? 18 : 10,
            paddingHorizontal: typeof badge === 'number' ? 4 : 0,
            borderRadius: 9,
            backgroundColor: t.brand.solid, // unread is blue; red is for errors (#169)
            borderWidth: 2,
            borderColor: t.surface.bgCard,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {typeof badge === 'number' ? (
            <Text style={{ color: t.text.onSolid, fontSize: 10, fontFamily: nativeFont('body', 600), fontVariant: ['tabular-nums'] }}>
              {badge > 9 ? '9+' : badge}
            </Text>
          ) : null}
        </View>
      ) : null}
    </Pressable>
  );
}

/**
 * «›» at the end of a card that has a «Más» sheet (#169): its own 44 px button that opens the sheet; a tap on the rest
 * of the card still opens the detail. Negative margins keep the card's height and the glyph where a plain «›» sits.
 */
export function CardOptionsButton({ accessibilityLabel, onPress }: { accessibilityLabel: string; onPress: () => void }) {
  const t = useAppTheme();
  return (
    <View style={{ marginHorizontal: -13, marginVertical: -10 }}>
      <IconButton tone="ghost" accessibilityLabel={accessibilityLabel} onPress={onPress} icon={<ChevronRight size={18} strokeWidth={2.4} color={t.text.muted} />} />
    </View>
  );
}
