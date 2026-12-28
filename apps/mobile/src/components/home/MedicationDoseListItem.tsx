import { useMemo } from "react";
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from "react-native";
import { Pill, Check } from "lucide-react-native";
import { Button, Chip, FadeThrough, IconTile, spacing, fontSize, nativeFont, useAppTheme, formatMedDose, formatClock, eventMs } from "@helu/ui";
import type { ThemeContextValue, AgendaEvent } from "@helu/ui";
import { doseStateForEvent } from "../agenda/doseRowState";

type MedicationEvent = Extract<AgendaEvent, { type: "medication" }>;

interface MedicationDoseListItemProps {
  event: MedicationEvent;
  onPress: () => void;
  onTake?: () => void;
  taking?: boolean;
  isLast?: boolean;
}

export function MedicationDoseListItem({ event, onPress, onTake, taking = false, isLast }: MedicationDoseListItemProps) {
  const t = useAppTheme();
  const doseState = doseStateForEvent(event);
  const styles = useMemo(() => makeStyles(t), [t]);

  const dose = formatMedDose(event.data.doseAmount, event.data.doseUnit, event.data.dosage);
  // A pending dose whose time already passed is late, not just «Tomar» (QA #171, Flujo 3).
  const late = doseState.kind === "pending" && (eventMs(event) ?? Infinity) < Date.now();
  // Largest accessibility sizes: the status goes under the text instead of squeezing it letter by letter (Flujo 32).
  const stacked = useWindowDimensions().fontScale >= 1.6;

  return (
    <View style={[styles.item, stacked && styles.itemStacked, !isLast && styles.itemBorder]}>
      <TouchableOpacity style={[styles.row, stacked && styles.rowStacked]} activeOpacity={0.7} onPress={onPress}>
        {/* Mockup «Medicamentos de hoy»: cuadro ámbar de 40 px; el estado va a la derecha en texto. */}
        <IconTile tone="medication" icon={<Pill size={19} strokeWidth={2.2} color={t.accent.medFg} />} />
        <View style={styles.info}>
          <Text style={[styles.title, { color: t.text.primary }]} numberOfLines={1}>{event.data.name}</Text>
          <Text style={[styles.subtitle, { color: t.text.secondary }]}>
            {formatClock(event.intakeTime)} · {dose}
            {late ? <Text style={{ color: t.status.warningFg, fontFamily: nativeFont("body", 600) }}> · Atrasada</Text> : null}
          </Text>
        </View>
      </TouchableOpacity>
      {/* «Tomar» → «✓ Tomado» con fade through (movimiento-interacciones.md §2 y §6). */}
      <FadeThrough value={doseState.kind}>
        {(kind) => (
          <>
            {kind === "pending" && onTake ? (
              <Button
                variant="success"
                icon={<Check size={16} strokeWidth={3} color={t.text.onSolid} />}
                onPress={onTake}
                disabled={taking}
                loading={taking}
                loadingLabel="Guardando…"
              >
                Tomar
              </Button>
            ) : null}
            {kind === "taken" ? (
              <Chip label="Tomado" tone="success" icon={<Check size={12} strokeWidth={3} color={t.status.successFg} />} />
            ) : null}
            {kind === "not-taken" ? <Chip label={doseState.reasonLabel ?? "No tomado"} tone="danger" /> : null}
            {kind === "later" ? <Chip label="Más tarde" tone="neutral" /> : null}
          </>
        )}
      </FadeThrough>
    </View>
  );
}

function makeStyles(t: ThemeContextValue) {
  return StyleSheet.create({
    item: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3],
      paddingVertical: spacing[3],
      paddingHorizontal: spacing[1],
    },
    itemStacked: {
      flexDirection: "column",
      alignItems: "flex-start",
    },
    // Full width, sized by its content: `flex: 1` in a column let the text collapse to one letter per line.
    rowStacked: {
      flex: 0,
      alignSelf: "stretch",
    },
    itemBorder: {
      borderBottomWidth: 1,
      borderBottomColor: t.border.light,
    },
    row: {
      flex: 1,
      minWidth: 0,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3],
    },
    info: {
      flex: 1,
      gap: 2,
    },
    // MASTER §5: dato en fila Inter 600, metadato Inter 400 13
    title: {
      fontSize: 16,
      lineHeight: 21,
      fontFamily: nativeFont("body", 500),
    },
    subtitle: {
      fontSize: fontSize.sm,
      lineHeight: 18,
      fontFamily: nativeFont("body", 400),
    },
  });
}
