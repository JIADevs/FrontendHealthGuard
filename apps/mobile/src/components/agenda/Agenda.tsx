import { useState, useMemo, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TabTitle } from "../TabTitle";
import Animated from "react-native-reanimated";
import { CalendarDays } from "lucide-react-native";

import { useMedicationIntakeIntent } from "../../hooks/useMedicationIntakeIntent";
import { useDailyCheckInIntent } from "../../hooks/useDailyCheckInIntent";
import type { AgendaRouteParams } from "../../navigation/RootNavigator";
import { notify } from "../../lib/notify";
import { useTakeDose } from "./useTakeDose";
import { eventSlotIso } from "./doseRowState";
import { EmptyDayCard } from "./AgendaEmpty";
import { useAgendaNavigation } from "./AgendaNavigation";
import { useCalendarSwipe } from "./useCalendarSwipe";
import { useSwipeDiscovery } from "../../lib/swipeDiscovery";
import { swipeHaptic } from "../../lib/haptics";

import {
  colors,
  radii,
  spacing,
  fontSize,
  fontWeight,
  useAppTheme,
  SkeletonGroup,
  SkeletonCard,
  useSkeletonVisible,
  HeluAgendaCalendar,
  IconButton,
  SegmentedControl,
  useFadeThrough,
  resolveCycleForDay,
} from "@helu/ui";
import type { ThemeContextValue } from "@helu/ui";

import {
  DailyCheckInForm,
  WellbeingTab,
  AgendaAddSheet,
  MedicationIntakeModal,
  AppointmentsTab,
  MedicationsTab,
  type AgendaView,
} from "../agenda";
import type { AgendaEvent } from "@helu/ui";

// ─── helpers ──────────────────────────────────────────────────────────────────

const AGENDA_TABS: { value: AgendaView; label: string }[] = [
  { value: "calendar", label: "Calendario" },
  { value: "appointments", label: "Citas" },
  { value: "medications", label: "Medicamentos" },
  { value: "wellbeing", label: "Bienestar" },
];

function isAgendaView(value: string | undefined): value is AgendaView {
  return (
    value === "calendar" ||
    value === "appointments" ||
    value === "medications" ||
    value === "wellbeing"
  );
}

// ─── main screen ──────────────────────────────────────────────────────────────

export interface AgendaProps {
  /** Route params: initial tab and notification intents */
  params: AgendaRouteParams;
}

/** Agenda tab: the four inner tabs, the add sheet and the notification intents. Navigation comes from `AgendaNavigationProvider`. */
export function Agenda({ params }: AgendaProps) {
  const t = useAppTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const nav = useAgendaNavigation();
  const [view, setView] = useState<AgendaView>("calendar");
  const [addSheetOpen, setAddSheetOpen] = useState(false);
  const [checkInFormOpen, setCheckInFormOpen] = useState(false);
  const [monthSheetOpen, setMonthSheetOpen] = useState(false);
  const [intentIntakeEvent, setIntentIntakeEvent] = useState<
    Extract<AgendaEvent, { type: "medication" }> | null
  >(null);
  const lastHandledIntentAt = useRef<number | null>(null);

  const intentAt = params.intentAt;
  const intentActive =
    typeof intentAt === "number" && intentAt !== lastHandledIntentAt.current;

  const medicationIntentEnabled =
    intentActive && params.intent === "medication-intake";
  const checkInIntentEnabled =
    intentActive && params.intent === "daily-checkin";

  const medicationIntent = useMedicationIntakeIntent({
    enabled: medicationIntentEnabled,
    medicationId: params.medicationId,
    cycleId: params.cycleId,
    scheduledTime: params.scheduledTime,
    medicationName: params.medicationName,
  });
  const checkInIntent = useDailyCheckInIntent(checkInIntentEnabled);

  useEffect(() => {
    if (isAgendaView(params.initialTab)) {
      setView(params.initialTab);
    }
  }, [params.initialTab]);

  useEffect(() => {
    if (!medicationIntentEnabled || !intentAt) return;

    if (medicationIntent.status === "missing-fields" || medicationIntent.status === "error") {
      lastHandledIntentAt.current = intentAt;
      setView("medications");
      return;
    }
    if (medicationIntent.status === "ready" && medicationIntent.event) {
      lastHandledIntentAt.current = intentAt;
      setView("calendar");
      setIntentIntakeEvent(medicationIntent.event);
    }
  }, [medicationIntentEnabled, medicationIntent, intentAt]);

  useEffect(() => {
    if (!checkInIntentEnabled || !intentAt) return;

    if (checkInIntent.status === "form") {
      lastHandledIntentAt.current = intentAt;
      setView("calendar");
      setCheckInFormOpen(true);
      return;
    }
    if (checkInIntent.status === "already-done" || checkInIntent.status === "error") {
      lastHandledIntentAt.current = intentAt;
      setView("wellbeing");
    }
  }, [checkInIntentEnabled, checkInIntent, intentAt]);

  const tabFade = useFadeThrough(view, { fullView: true });
  const intentLoading =
    (medicationIntentEnabled && medicationIntent.status === "loading") ||
    (checkInIntentEnabled && checkInIntent.status === "loading");

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Mockup «Agenda»: título H1 y las 4 pestañas siempre visibles (control segmentado). */}
      <View style={styles.header}>
        <TabTitle
          title="Agenda"
          onAdd={() => setAddSheetOpen(true)}
          addLabel="Agregar a la agenda"
          actions={
            // On every tab, as in the mockups: a date lives in the calendar, so it switches there (#169).
            <IconButton
              icon={<CalendarDays size={19} strokeWidth={2.2} color={t.text.icon} />}
              accessibilityLabel="Ir a una fecha"
              onPress={() => {
                setView("calendar");
                setMonthSheetOpen(true);
              }}
            />
          }
        />
        <SegmentedControl
          accessibilityLabel="Vista de la agenda"
          options={AGENDA_TABS}
          value={view}
          onChange={(next) => {
            if (isAgendaView(next)) setView(next);
          }}
        />
      </View>

      {/* Pestañas internas: fade through, sale en 100 ms y entra en 250 ms subiendo 4 px (§3). */}
      <Animated.View style={[styles.tabContent, tabFade.style]}>
      {intentLoading ? (
        // Abriendo desde una notificación: esqueleto de la lista del día mientras se prepara la hoja.
        <SkeletonGroup label="Abriendo la toma" style={styles.skeletonList}>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </SkeletonGroup>
      ) : tabFade.shown === "calendar" ? (
        <CalendarTab
          intentIntakeEvent={intentIntakeEvent}
          onIntentIntakeConsumed={() => setIntentIntakeEvent(null)}
          onAdd={() => setAddSheetOpen(true)}
          onCheckIn={() => setCheckInFormOpen(true)}
          monthSheetOpen={monthSheetOpen}
          onMonthSheetClose={() => setMonthSheetOpen(false)}
        />
      ) : tabFade.shown === "appointments" ? (
        <AppointmentsTab />
      ) : tabFade.shown === "medications" ? (
        <MedicationsTab />
      ) : (
        <WellbeingTab />
      )}
      </Animated.View>

      {!intentLoading ? (
        <>
          <AgendaAddSheet
            visible={addSheetOpen}
            onClose={() => setAddSheetOpen(false)}
            onAddAppointment={nav.newAppointment}
            onAddMedication={nav.newMedication}
            onAddTask={nav.newTask}
            onAddCheckIn={() => setCheckInFormOpen(true)}
          />

          {checkInFormOpen ? (
            <DailyCheckInForm onClose={() => setCheckInFormOpen(false)} />
          ) : null}
        </>
      ) : null}

    </SafeAreaView>
  );
}

// ─── calendar tab ─────────────────────────────────────────────────────────────

const WEEKDAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const weekdayOf = (dateKey: string) => WEEKDAYS[new Date(`${dateKey}T12:00:00`).getDay()]!;

function CalendarTab({
  intentIntakeEvent,
  onIntentIntakeConsumed,
  onAdd,
  onCheckIn,
  monthSheetOpen,
  onMonthSheetClose,
}: {
  onCheckIn: () => void;
  monthSheetOpen: boolean;
  onMonthSheetClose: () => void;
  intentIntakeEvent: Extract<AgendaEvent, { type: "medication" }> | null;
  onIntentIntakeConsumed: () => void;
  /** Opens «¿Qué quieres agregar?» from an empty day */
  onAdd: () => void;
}) {
  const t = useAppTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const nav = useAgendaNavigation();
  const [intakeEvent, setIntakeEvent] = useState<Extract<AgendaEvent, { type: "medication" }> | null>(null);
  const [intakeStep, setIntakeStep] = useState<"missed" | "time" | undefined>(undefined);
  const [checkInEvent, setCheckInEvent] = useState<Extract<AgendaEvent, { type: "checkin" }> | null>(null);
  const takeDose = useTakeDose();

  const take = (event: Extract<AgendaEvent, { type: "medication" }>) => {
    const cycle = resolveCycleForDay(event.data, event.dayKey);
    if (!cycle) {
      notify({ tone: "error", message: "No encontramos el ciclo de esta toma" });
      return;
    }
    takeDose.take(cycle.id, eventSlotIso(event));
  };
  const openIntake = (event: Extract<AgendaEvent, { type: "medication" }>, step?: "missed" | "time") => {
    setIntakeStep(step);
    setIntakeEvent(event);
  };
  // Swipe actions of the day rows (module 14, v2.35) and the first-time hint.
  const swipe = useCalendarSwipe({ onTake: take, onIntake: openIntake });
  // The hint shows only on a day with a row that swipes; that row peeks.
  const [firstSwipeKey, setFirstSwipeKey] = useState<string | null>(null);
  const discovery = useSwipeDiscovery("calendar", firstSwipeKey !== null);

  useEffect(() => {
    if (intentIntakeEvent) {
      setIntakeEvent(intentIntakeEvent);
      onIntentIntakeConsumed();
    }
  }, [intentIntakeEvent, onIntentIntakeConsumed]);

  return (
    <View style={styles.tabContent}>
      <HeluAgendaCalendar
        onMedicationPress={(event) => openIntake(event)}
        onAppointmentPress={(event) => nav.openAppointment(event.data.id)}
        onCheckInPress={setCheckInEvent}
        onTaskPress={(event) => nav.openTask(event.data.id)}
        onMedicationTake={take}
        onTaskComplete={(event) => nav.openTask(event.data.id, "complete")}
        takingCycleId={takeDose.takingCycleId}
        renderEmptyDay={(dateKey) => <EmptyDayCard weekday={weekdayOf(dateKey)} onAdd={onAdd} />}
        eventSwipe={(event) => {
          const config = swipe.eventSwipe(event);
          return config && discovery.peek && swipeKey(event) === firstSwipeKey ? { ...config, peek: true } : config;
        }}
        onDayEventsChange={(events) => {
          const first = events.find((e) => swipe.eventSwipe(e));
          setFirstSwipeKey(first ? swipeKey(first) : null);
        }}
        eventMore={swipe.eventMore}
        onSwipeHaptic={swipeHaptic}
        onSwipeRowOpen={discovery.dismiss}
        dayListHeader={discovery.hint ? <View style={styles.hint}>{discovery.hint}</View> : null}
        onCheckIn={onCheckIn}
        monthSheetOpen={monthSheetOpen}
        onMonthSheetClose={onMonthSheetClose}
      />
      {swipe.overlays}

      {intakeEvent ? (
        <MedicationIntakeModal event={intakeEvent} initialStep={intakeStep} onClose={() => setIntakeEvent(null)} />
      ) : null}

      {checkInEvent ? (
        <DailyCheckInForm
          onClose={() => setCheckInEvent(null)}
          initialValues={checkInEvent.data}
        />
      ) : null}
    </View>
  );
}

/** Stable key of a day row for the first-time peek (an index would move with the list). */
function swipeKey(event: AgendaEvent): string {
  if (event.type === "medication") return `medication-${event.data.id}-${event.dayKey}-${event.intakeTime}`;
  return `${event.type}-${event.data.id}`;
}

// ─── styles ───────────────────────────────────────────────────────────────────

function makeStyles(t: ThemeContextValue) {
  return StyleSheet.create({
    container:          { flex: 1, backgroundColor: t.surface.bg },
    // Mockup: cabecera sobre el fondo de pantalla, H1 Nunito 900 26 y el segmentado debajo.
    header:             {
      paddingHorizontal: spacing[4],
      paddingTop: spacing[3],
      paddingBottom: spacing[3],
      gap: spacing[3],
      backgroundColor: t.surface.bg,
    },
    tabContent:         { flex: 1 },
    hint:               { paddingHorizontal: spacing[4] },
    skeletonList:       { gap: spacing[3], paddingHorizontal: spacing[4], paddingTop: spacing[3] },
    center:{ flex: 1, alignItems: "center", justifyContent: "center", gap: spacing[3], padding: spacing[6] },
    iconBtn:            { width: 34, height: 34, borderRadius: radii.sm, alignItems: "center", justifyContent: "center", backgroundColor: t.surface.bg },

    fieldLabel:         { fontSize: fontSize.sm, fontWeight: fontWeight.semibold, color: t.text.primary, marginBottom: spacing[2] },
    errorText:          { color: t.status.errorFg, fontSize: fontSize.sm, marginTop: spacing[3], backgroundColor: t.status.errorBg, padding: spacing[3], borderRadius: radii.sm },
    retryText:          { color: t.brand.fg, fontSize: fontSize.sm, fontWeight: fontWeight.semibold, marginTop: spacing[2] },
    typeRow:            { flexDirection: "row", gap: spacing[2] },
    typePill:           { flex: 1, paddingVertical: spacing[2], borderRadius: radii.md, alignItems: "center", backgroundColor: t.surface.bg, borderWidth: 1, borderColor: t.border.medium },
    typePillActive:     { backgroundColor: t.brand.fg, borderColor: t.brand.fg },
    typePillText:       { fontSize: fontSize.sm, fontWeight: fontWeight.semibold, color: t.text.secondary },
    typePillTextActive: { color: colors.white },
  });
}
