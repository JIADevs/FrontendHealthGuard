import { StyleSheet, Text, View } from "react-native";
import { ChevronRight, Pause } from "lucide-react-native";
import type { MissionSummary } from "@helu/api";
import { Chip, nativeFont, spacing, useAppTheme, PressableScale, elevation } from "@helu/ui";
import { ProgressRing } from "../home/ProgressRing";
import { MissionTypeIcon } from "./MissionTypeIcon";
import { missionTypeShort, nextActionLabel, relativeDay, shortDate } from "./missionCopy";

/**
 * Fila de misión de la lista H2 (mockup «Misiones», DU-37): anillo, chip de tipo gris, objetivo y
 * «Sigue: … · fecha». Sin botón: toda la fila abre la misión. Pausadas en gris, completadas con ✓.
 */
export function MissionRow({ mission, onPress }: { mission: MissionSummary; onPress: () => void }) {
  const t = useAppTheme();
  // Canceled shows only from an appointment detail (its appointment was canceled, DU-51): gray, like paused.
  const canceled = mission.status === "canceled";
  const paused = mission.status === "paused" || canceled;
  const completed = mission.status === "completed";
  const { completed: done, total } = mission.progress;
  const ratio = total ? done / total : 0;
  // Therapy without a known total (RF-40): no percentage, «–» in the ring and «Total pendiente».
  const pendingTotal = !total && mission.progress.unit === "sessions";
  const due = mission.nextAction?.dueAt;

  const detail = completed
    ? `Terminada el ${shortDate(mission.completedAt)}`
    : canceled
      ? "Se canceló con la cita"
      : paused
      ? "Pausada · toca para reanudar"
      : `Sigue: ${nextActionLabel(mission.nextAction)}${pendingTotal ? " · Total pendiente" : ""}`;

  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${mission.title}. ${detail}${due && !paused && !completed ? `, ${relativeDay(due)}` : ""}`}
      style={[styles.card, { borderColor: elevation.cardBorder, backgroundColor: t.surface.bgCard }]}
    >
      <ProgressRing size={52} progress={paused ? 0 : ratio}>
        <Text style={[styles.ring, { color: paused || pendingTotal ? t.text.muted : t.text.primary }]}>
          {total ? `${done}/${total}` : pendingTotal ? "–" : `${done}`}
        </Text>
      </ProgressRing>
      <View style={styles.copy}>
        <View style={styles.chips}>
          <Chip
            label={missionTypeShort[mission.type]}
            tone="neutral"
            icon={<MissionTypeIcon type={mission.type} size={12} color={t.text.onMuted} />}
          />
          {canceled ? (
            <Chip label="Cancelada" tone="neutral" />
          ) : paused ? (
            <Chip label="Pausada" tone="neutral" icon={<Pause size={12} color={t.text.onMuted} />} />
          ) : null}
        </View>
        <Text style={[styles.title, { color: paused ? t.text.secondary : t.text.primary }]} numberOfLines={2}>
          {mission.title}
        </Text>
        <Text style={[styles.meta, { color: t.text.secondary }]} numberOfLines={2}>
          {detail}
          {due && !paused && !completed ? (
            <Text style={{ color: t.text.primary, fontFamily: nativeFont("body", 700) }}> · {relativeDay(due)}</Text>
          ) : null}
        </Text>
      </View>
      <ChevronRight size={18} strokeWidth={2.4} color={t.text.muted} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[4],
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    boxShadow: elevation.card,
  },
  ring: { fontSize: 14, fontFamily: nativeFont("heading", 900) },
  copy: { flex: 1, gap: 4 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  title: { fontSize: 15, lineHeight: 20, fontFamily: nativeFont("heading", 800) },
  meta: { fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 400) },
});
