import { Pressable, Text, View } from 'react-native';
import { spacing, nativeFont } from '../../tokens/tokens';
import { useAppTheme } from '../../tokens/ThemeProvider';
import { IconTile } from '../../primitives/IconTile/IconTile.native';
import type { ListRowProps } from './ListRow.types';

export function ListRow({ title, meta, icon, tone = 'neutral', trailing, onPress, accessibilityLabel, destructive = false }: ListRowProps) {
  const t = useAppTheme();
  const body = (
    <>
      {icon ? <IconTile icon={icon} tone={destructive ? 'danger' : tone} /> : null}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text numberOfLines={2} style={{ fontSize: 16, lineHeight: 21, fontFamily: nativeFont('body', 500), color: destructive ? t.status.errorFg : t.text.primary }}>
          {title}
        </Text>
        {meta ? (
          <Text numberOfLines={2} style={{ fontSize: 13, lineHeight: 18, fontFamily: nativeFont('body', 500), fontVariant: ['tabular-nums'], color: t.text.secondary, marginTop: 2 }}>
            {meta}
          </Text>
        ) : null}
      </View>
      {trailing}
    </>
  );
  const row = { flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing[3], minHeight: 44 };
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? (meta ? `${title}, ${meta}` : title)}
        style={({ pressed }) => [row, { borderRadius: 12, backgroundColor: pressed ? t.surface.muted : 'transparent' }]}
      >
        {body}
      </Pressable>
    );
  }
  return <View style={row}>{body}</View>;
}
