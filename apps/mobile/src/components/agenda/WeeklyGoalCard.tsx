import { StyleSheet, Text, View } from "react-native";
import type { Medication } from "@helu/api";
import { elevation, nativeFont, spacing, useAppTheme } from "@helu/ui";
import { ProgressRing } from "../home/ProgressRing";
import { weekAdherence } from "./medicationCycles";

/** Mockup «Medicamentos»: «META SEMANAL · Tomas de la semana · Llevas 12 de 14 esta semana» with its ring (#169). */
export function WeeklyGoalCard({ medications }: { medications: Medication[] }) {
  const t = useAppTheme();
  const week = weekAdherence(medications);
  if (!week) return null;
  return (
    <View
      style={[styles.card, { backgroundColor: t.surface.bgCard, borderColor: elevation.cardBorder }]}
      accessible
      accessibilityLabel={`Meta semanal: llevas ${week.taken} de ${week.due} tomas esta semana`}
    >
      <ProgressRing size={64} progress={week.taken / week.due}>
        <Text style={[styles.ring, { color: t.text.primary }]}>{`${week.taken}/${week.due}`}</Text>
      </ProgressRing>
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={[styles.eyebrow, { color: t.status.successFg }]}>META SEMANAL</Text>
        <Text style={[styles.title, { color: t.text.primary }]}>Tomas de la semana</Text>
        <Text style={[styles.sub, { color: t.text.secondary }]}>
          Llevas {week.taken} de {week.due} esta semana.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[4],
    padding: spacing[4],
    borderRadius: 18,
    borderWidth: 1,
    boxShadow: elevation.card,
    marginBottom: spacing[4],
  },
  ring: { fontSize: 15, fontFamily: nativeFont("heading", 900) },
  eyebrow: { fontSize: 11, letterSpacing: 1, fontFamily: nativeFont("heading", 900) },
  title: { fontSize: 16, lineHeight: 21, fontFamily: nativeFont("heading", 800) },
  sub: { fontSize: 14, lineHeight: 19, fontFamily: nativeFont("body", 400) },
});
