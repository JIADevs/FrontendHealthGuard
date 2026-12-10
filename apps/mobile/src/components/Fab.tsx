import { StyleSheet, View } from "react-native";
import { Plus, type LucideIcon } from "lucide-react-native";
import { PressableScale, elevation, spacing, useAppTheme } from "@helu/ui";

interface FabProps {
  onPress: () => void;
  accessibilityLabel: string;
  /** Kit `fab(n)`: «+» by default; Bienestar uses the heart (mockup «Bienestar»). */
  icon?: LucideIcon;
}

/** Kit `.fab` (A + C): 58 px, radio 18 y la única sombra con color. Agenda y Documentos. */
export function Fab({ onPress, accessibilityLabel, icon: Icon = Plus }: FabProps) {
  const t = useAppTheme();
  // The anchor is absolute, not the button: PressableScale puts its style on an inner view, so the
  // outer Pressable used to sit in the flow and the FAB moved with the content above it (it jumped
  // when the skeleton turned into the list).
  return (
    <View style={styles.anchor} pointerEvents="box-none">
      <PressableScale
        style={[styles.fab, { backgroundColor: t.brand.solid }]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
      >
        <Icon color={t.text.onSolid} size={26} strokeWidth={2.6} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  anchor: {
    position: "absolute",
    right: spacing[5],
    bottom: spacing[6],
    zIndex: 90,
  },
  fab: {
    width: 58,
    height: 58,
    borderRadius: 18,
    boxShadow: elevation.fab,
    alignItems: "center",
    justifyContent: "center",
  },
});
