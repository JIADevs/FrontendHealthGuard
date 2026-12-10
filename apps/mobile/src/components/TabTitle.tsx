import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Plus } from "lucide-react-native";
import { IconButton, nativeFont, useAppTheme } from "@helu/ui";

interface TabTitleProps {
  title: string;
  /** A + C rule 6: adding is always the round «+» in the header, never a FAB. */
  onAdd?: () => void;
  addLabel?: string;
  /** Extra header buttons left of the «+» (e.g. the Agenda calendar icon) */
  actions?: ReactNode;
}

/** Title of a main tab (A + C `.mhead`): Display 28 and the optional round «+». */
export function TabTitle({ title, onAdd, addLabel = "Agregar", actions }: TabTitleProps) {
  const t = useAppTheme();
  return (
    <View style={styles.row}>
      <Text style={[styles.title, { color: t.text.primary }]} accessibilityRole="header" numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.actions}>
        {actions}
        {onAdd ? (
          <IconButton
            icon={<Plus size={20} strokeWidth={2.6} color={t.brand.solid} />}
            accessibilityLabel={addLabel}
            onPress={onAdd}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 44 },
  actions: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { flexShrink: 1, fontSize: 28, lineHeight: 31, letterSpacing: -0.56, fontFamily: nativeFont("display", 600) },
});
