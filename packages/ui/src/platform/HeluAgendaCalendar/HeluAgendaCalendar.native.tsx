import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ScrollView, Text, View, StyleSheet, Pressable } from "react-native";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react-native";
import { useCalendarEventsQuery } from "@helu/api/reactQueryHooks";
import { BottomSheet } from "../../containers/BottomSheet/BottomSheet.native";
import type { BottomSheetHandle } from "../../containers/BottomSheet/BottomSheet.types";
import { Button } from "../../primitives/Button/Button.native";
import { IconTile } from "../../primitives/IconTile/IconTile.native";
import { buildDayActivityMap } from "./dayActivityIndicators";
import { IconButton } from "../../primitives/IconButton/IconButton.native";
import Animated from "react-native-reanimated";
import { SkeletonCard, SkeletonGroup, contentEntering, useSkeletonVisible } from "../../motion/motion.native";
import { PullRefreshIndicator, usePullRefresh } from "../../motion/PullRefresh.native";
import { fontSize, nativeFont, spacing } from "../../tokens/tokens";
import { useAppTheme } from "../../tokens/ThemeProvider";
import { DayPlanList, type AgendaEventSwipe } from "./DayEventList";
import { FocusBar } from "./FocusBar";
import { eventMs, planDay } from "./dayPlan";
import { SwipeRowGroup } from "../../containers/SwipeRow/SwipeRowGroup.native";
import type { SwipeHaptic, SwipeRowGroupHandle } from "../../containers/SwipeRow/SwipeRow.types";
import { CALENDAR_TYPE_ICONS, calendarTypeColor, type CalendarTypeKind } from "./WeekStrip";
import { useHeluAgendaCalendar } from "./useHeluAgendaCalendar";
import { addLocalDays, addMonths, buildMonthGrid, endOfMonth, startOfMonth, todayLocalDateKey } from "./calendarDateUtils";
import { eventKey, filterEventsForDates, type AgendaEvent } from "./mapCalendarApiToEvents";

export interface HeluAgendaCalendarProps {
    initialDate?: string;
    onMedicationPress?: (event: Extract<AgendaEvent, { type: "medication" }>) => void;
    onAppointmentPress?: (event: Extract<AgendaEvent, { type: "appointment" | "exam" }>) => void;
    onCheckInPress?: (event: Extract<AgendaEvent, { type: "checkin" }>) => void;
    onTaskPress?: (event: Extract<AgendaEvent, { type: "task" }>) => void;
    onMedicationTake?: (event: Extract<AgendaEvent, { type: "medication" }>) => void;
    onTaskComplete?: (event: Extract<AgendaEvent, { type: "task" }>) => void;
    takingCycleId?: string;
    /** Content for a day with no events (mockup «Calendario · día sin eventos»). Defaults to a short line. */
    renderEmptyDay?: (dateKey: string) => ReactNode;
    /** Swipe actions of each day row (module 14, v2.35); `null` = the row does not swipe */
    eventSwipe?: (event: AgendaEvent) => AgendaEventSwipe | null;
    eventMore?: (event: AgendaEvent) => (() => void) | undefined;
    onSwipeHaptic?: (kind: SwipeHaptic) => void;
    /** A row opened by swiping (e.g. hides the first-time hint) */
    onSwipeRowOpen?: () => void;
    /** Above the day's rows, e.g. the first-time swipe hint */
    dayListHeader?: ReactNode;
    /** The selected day's events once loaded (e.g. to know whether any row swipes) */
    onDayEventsChange?: (events: AgendaEvent[]) => void;
    /** Today's check-in is missing: the row or the bar opens the check-in sheet */
    onCheckIn?: () => void;
    /** «Ir a una fecha» opened from the screen header's calendar icon (A + C) */
    monthSheetOpen?: boolean;
    onMonthSheetClose?: () => void;
}

export function HeluAgendaCalendar({
    initialDate,
    onMedicationPress,
    onAppointmentPress,
    onCheckInPress,
    onTaskPress,
    onMedicationTake,
    onTaskComplete,
    renderEmptyDay,
    takingCycleId,
    eventSwipe,
    eventMore,
    onSwipeHaptic,
    onSwipeRowOpen,
    dayListHeader,
    onDayEventsChange,
    onCheckIn,
    monthSheetOpen = false,
    onMonthSheetClose,
}: HeluAgendaCalendarProps) {
    const rows = useRef<SwipeRowGroupHandle>(null);
    const calendar = useHeluAgendaCalendar(initialDate);
    const t = useAppTheme();
    const today = todayLocalDateKey();
    const isToday = calendar.selectedDate === today;
    const dayEvents = filterEventsForDates(calendar.events, [calendar.selectedDate]);
    const plan = planDay(dayEvents, { isToday });
    const todayPlan = isToday ? plan : calendar.todayEvents ? planDay(calendar.todayEvents, { isToday: true }) : null;
    // «¡Todo al día!» says what comes tomorrow (L13); tomorrow is in the loaded range unless it starts a new one.
    const tomorrowFirst = isToday
        ? filterEventsForDates(calendar.events, [addLocalDays(today, 1)])
              .filter((e) => e.type !== "checkin")
              .sort((a, b) => (eventMs(a) ?? Infinity) - (eventMs(b) ?? Infinity))[0]
        : undefined;
    const [barHeight, setBarHeight] = useState(0);
    // Never say «nada agendado» before knowing: skeleton until the selected day is loaded (§6c).
    const showSkeleton = useSkeletonVisible(calendar.isLoading || calendar.isDayLoading);
    const pull = usePullRefresh(calendar.refetch, calendar.updatedAt);

    const dayEventsRef = useRef(onDayEventsChange);
    dayEventsRef.current = onDayEventsChange;
    const dayEventsKey = showSkeleton ? "" : dayEvents.map((e, i) => eventKey(e, i)).join("|");
    useEffect(() => {
        if (!showSkeleton) dayEventsRef.current?.(dayEvents);
        // `dayEvents` is rebuilt every render; its keys say when it really changed.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dayEventsKey, showSkeleton]);

    function openEvent(event: AgendaEvent) {
        if (event.type === "medication") onMedicationPress?.(event);
        else if (event.type === "appointment" || event.type === "exam") onAppointmentPress?.(event);
        else if (event.type === "checkin") onCheckInPress?.(event);
        else onTaskPress?.(event);
    }

    return (
        <View style={styles.root}>
            <DateRow
                selectedDate={calendar.selectedDate}
                onPrevious={() => calendar.selectDate(addLocalDays(calendar.selectedDate, -1))}
                onNext={() => calendar.selectDate(addLocalDays(calendar.selectedDate, 1))}
            />

            {showSkeleton ? (
                // §6c «Agenda · Calendario»: 3 filas con el borde de color en gris y el bloque del botón.
                <SkeletonGroup label="Cargando la agenda del día" style={styles.skeleton}>
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                </SkeletonGroup>
            ) : calendar.isError ? (
                // m7 «Error al cargar»: what failed, the likely cause and «Reintentar», in place of the day.
                <View style={[styles.center, styles.errorBox]}>
                    <Text style={[styles.errorTitle, { color: t.status.errorFg }]} accessibilityRole="header">
                        No se pudo cargar tu agenda
                    </Text>
                    <Text style={[styles.errorText, { color: t.text.icon }]}>Revisa tu conexión e intenta de nuevo.</Text>
                    <Button
                        icon={<RefreshCw size={17} strokeWidth={2.4} color={t.text.onSolid} />}
                        onPress={() => void calendar.refetch()}
                    >
                        Reintentar
                    </Button>
                </View>
            ) : (
                <Animated.View entering={contentEntering} style={styles.list}>
                    <ScrollView
                        style={styles.list}
                        contentContainerStyle={[styles.listContent, { paddingBottom: barHeight + spacing[4] }]}
                        onScroll={pull.onScroll}
                        onScrollBeginDrag={() => rows.current?.closeAll()}
                        scrollEventThrottle={16}
                        refreshControl={pull.refreshControl}
                    >
                        {dayEvents.length === 0 && !plan.checkInRow ? (
                            renderEmptyDay ? (
                                renderEmptyDay(calendar.selectedDate)
                            ) : (
                                <Text style={[styles.empty, { color: t.text.secondary }]}>Nada para este día</Text>
                            )
                        ) : (
                            <SwipeRowGroup ref={rows} onRowOpen={onSwipeRowOpen}>
                                {dayListHeader}
                                <DayPlanList
                                    plan={plan}
                                    isToday={isToday}
                                    onEventPress={openEvent}
                                    onCheckIn={onCheckIn}
                                    eventSwipe={eventSwipe}
                                    eventMore={eventMore}
                                    onSwipeHaptic={onSwipeHaptic}
                                />
                            </SwipeRowGroup>
                        )}
                    </ScrollView>
                    <PullRefreshIndicator state={pull} />
                </Animated.View>
            )}

            {!showSkeleton && !calendar.isError ? (
                <FocusBar
                    isToday={isToday}
                    todayPlan={todayPlan}
                    todayLabel={dayTitle(today).toUpperCase()}
                    tomorrowFirst={tomorrowFirst}
                    takingCycleId={takingCycleId}
                    onTake={(doses) => doses.forEach((dose) => onMedicationTake?.(dose))}
                    onMore={openEvent}
                    onOpen={openEvent}
                    onCompleteTask={(event) => onTaskComplete?.(event)}
                    onCheckIn={() => onCheckIn?.()}
                    onGoToday={calendar.goToToday}
                    onHeight={setBarHeight}
                />
            ) : null}

            {monthSheetOpen ? (
                <MonthSheet
                    selectedDate={calendar.selectedDate}
                    onPick={(date) => calendar.selectDate(date)}
                    onClose={() => onMonthSheetClose?.()}
                />
            ) : null}
        </View>
    );
}

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const WEEKDAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

function capitalize(value: string): string {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

/** «Hoy, martes 3», «Ayer, lunes 2», «Mañana, miércoles 4»; otro día «Jueves 5» (y el mes si no es el actual). */
function dayTitle(isoDate: string): string {
    const d = new Date(`${isoDate}T12:00:00`);
    const today = todayLocalDateKey();
    const base = `${WEEKDAYS[d.getDay()]} ${d.getDate()}`;
    if (isoDate === today) return `Hoy, ${base}`;
    if (isoDate === addLocalDays(today, -1)) return `Ayer, ${base}`;
    if (isoDate === addLocalDays(today, 1)) return `Mañana, ${base}`;
    return capitalize(isoDate.slice(0, 7) === today.slice(0, 7) ? base : `${base} de ${MONTHS[d.getMonth()]}`);
}

/** A + C (m12): la fecha del día con dos flechas que cambian de día; el mes completo se abre desde la cabecera. */
function DateRow({ selectedDate, onPrevious, onNext }: { selectedDate: string; onPrevious: () => void; onNext: () => void }) {
    const t = useAppTheme();
    return (
        <View style={styles.weekHeader}>
            <Text style={[styles.dayTitle, styles.grow, { color: t.text.primary }]} accessibilityRole="header" accessibilityLiveRegion="polite">
                {dayTitle(selectedDate)}
            </Text>
            <IconButton icon={<ChevronLeft size={16} color={t.text.primary} />} accessibilityLabel="Día anterior" onPress={onPrevious} />
            <IconButton icon={<ChevronRight size={16} color={t.text.primary} />} accessibilityLabel="Día siguiente" onPress={onNext} />
        </View>
    );
}

/**
 * v2.10 · Hoja «Ir a una fecha»: el mes completo con los mismos íconos por tipo de la tira (hasta 3),
 * flechas de mes, la leyenda y «Volver a hoy». Tocar un día cierra la hoja y la agenda salta allá.
 * Mientras llega el mes, los días van sin íconos: nunca «sin eventos» antes de saberlo.
 */
function MonthSheet({ selectedDate, onPick, onClose }: { selectedDate: string; onPick: (date: string) => void; onClose: () => void }) {
    const t = useAppTheme();
    const sheetRef = useRef<BottomSheetHandle>(null);
    const [month, setMonth] = useState(startOfMonth(selectedDate));
    // Always 6 rows (the sheet keeps its height between months), with the neighbouring months' days dimmed.
    // Explicit rows of 7 flex cells: percentage widths round up on some screens and push a day to its own line.
    const grid = useMemo(() => buildMonthGrid(month, { fillOutside: true, rows: 6 }), [month]);
    const weeks = useMemo(() => Array.from({ length: 6 }, (_, r) => grid.slice(r * 7, r * 7 + 7)), [grid]);
    const first = grid[0];
    const last = grid[grid.length - 1];
    const query = useCalendarEventsQuery(first?.kind === "day" ? first.date : month, last?.kind === "day" ? last.date : endOfMonth(month));
    const activity = useMemo(() => buildDayActivityMap(query.data ?? []), [query.data]);
    const d = new Date(`${month}T12:00:00`);
    const label = capitalize(`${MONTHS[d.getMonth()]} ${d.getFullYear()}`);
    const pick = (date: string) => sheetRef.current?.close(() => onPick(date)) ?? onPick(date);

    return (
        <BottomSheet
            ref={sheetRef}
            eyebrow="AGENDA"
            title="Ir a una fecha"
            icon={<IconTile tone="brand" size="lg" round icon={<CalendarDays size={24} strokeWidth={2.2} color={t.brand.text} />} />}
            onClose={onClose}
        >
            <View style={styles.sheetBody}>
                <View style={styles.sheetMonthRow}>
                    <Text style={[styles.monthLabel, styles.grow, { color: t.text.primary }]} accessibilityRole="header" accessibilityLiveRegion="polite">
                        {label}
                    </Text>
                    <IconButton
                        icon={<ChevronLeft size={16} color={t.text.primary} />}
                        accessibilityLabel="Mes anterior"
                        onPress={() => setMonth(addMonths(month, -1))}
                    />
                    <IconButton
                        icon={<ChevronRight size={16} color={t.text.primary} />}
                        accessibilityLabel="Mes siguiente"
                        onPress={() => setMonth(addMonths(month, 1))}
                    />
                </View>
                <View style={styles.monthGrid}>
                    <View style={styles.monthRow}>
                        {["D", "L", "M", "M", "J", "V", "S"].map((w, i) => (
                            <Text key={i} style={[styles.monthWeekday, { color: t.text.secondary }]}>
                                {w}
                            </Text>
                        ))}
                    </View>
                    {weeks.map((week, r) => (
                        <View key={r} style={styles.monthRow}>
                            {week.map((cell, i) => {
                                if (cell.kind === "empty") return <View key={`e${i}`} style={[styles.monthCellSlot, styles.monthCellEmpty]} />;
                                const day = activity.get(cell.date);
                                const kinds: CalendarTypeKind[] = day
                                    ? ([
                                          day.hasMedications && "medication",
                                          day.hasAppointments && "appointment",
                                          day.hasCheckIn && "checkin",
                                          day.hasTasks && "task",
                                      ].filter(Boolean) as CalendarTypeKind[]).slice(0, 3)
                                    : [];
                                const selected = cell.date === selectedDate;
                                return (
                                    <View key={cell.date} style={[styles.monthCellSlot, !cell.inMonth && !selected && styles.monthCellOutside]}>
                                        <Pressable
                                            onPress={() => pick(cell.date)}
                                            accessibilityRole="button"
                                            accessibilityState={{ selected }}
                                            accessibilityLabel={`${cell.dayNumber}${cell.isToday ? ", hoy" : ""}${kinds.length ? `, ${kinds.length} ${kinds.length === 1 ? "tipo de evento" : "tipos de eventos"}` : ""}`}
                                            style={({ pressed }) => [
                                                styles.monthCell,
                                                selected
                                                    ? { backgroundColor: t.brand.solid, borderColor: t.brand.text }
                                                    : cell.isToday
                                                      ? { backgroundColor: t.brand.tint, borderColor: t.brand.focus, borderWidth: 2 }
                                                      : { backgroundColor: t.surface.bgCard, borderColor: t.border.default },
                                                pressed && { opacity: 0.7 },
                                            ]}
                                        >
                                            <Text style={[styles.monthDay, { color: selected ? t.text.onSolid : cell.isToday ? t.brand.text : t.text.primary }]}>
                                                {cell.dayNumber}
                                            </Text>
                                            <View style={styles.monthIcons}>
                                                {kinds.map((k) => {
                                                    const Icon = CALENDAR_TYPE_ICONS[k];
                                                    return <Icon key={k} size={9} strokeWidth={2.6} color={selected ? t.text.onSolid : calendarTypeColor(t, k)} />;
                                                })}
                                            </View>
                                        </Pressable>
                                    </View>
                                );
                            })}
                        </View>
                    ))}
                </View>
                <CalendarLegend />
                <Button variant="secondary" fullWidth icon={<CalendarDays size={16} color={t.brand.text} />} onPress={() => pick(todayLocalDateKey())}>
                    Volver a hoy
                </Button>
                <Text style={[styles.sheetHint, { color: t.text.secondary }]}>Toca un día para verlo.</Text>
            </View>
        </BottomSheet>
    );
}

function CalendarLegend() {
    const t = useAppTheme();
    // v2.3: la leyenda repite los íconos de la tira, así el tipo no depende solo del color.
    const items: { kind: CalendarTypeKind; label: string }[] = [
        { kind: "medication", label: "Tomas" },
        { kind: "appointment", label: "Citas" },
        { kind: "checkin", label: "Estado de ánimo" },
        { kind: "task", label: "Tareas" },
    ];
    return (
        <View style={styles.legend}>
            {items.map((item) => {
                const Icon = CALENDAR_TYPE_ICONS[item.kind];
                return (
                    <View key={item.kind} style={styles.legendItem}>
                        <Icon size={14} strokeWidth={2.4} color={calendarTypeColor(t, item.kind)} />
                        <Text style={[styles.legendLabel, { color: t.text.secondary }]}>{item.label}</Text>
                    </View>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: spacing[6],
    },
    list: {
        flex: 1,
    },
    skeleton: {
        gap: spacing[3],
        paddingHorizontal: spacing[4],
    },
    listContent: {
        paddingBottom: spacing[6],
    },
    empty: {
        fontSize: fontSize.sm,
        textAlign: "center",
        paddingHorizontal: spacing[4],
        paddingTop: spacing[4],
    },
    errorBox: {
        gap: spacing[3],
        paddingHorizontal: spacing[6],
    },
    errorTitle: {
        fontSize: 18,
        lineHeight: 22,
        fontFamily: nativeFont("body", 600),
        textAlign: "center",
    },
    errorText: {
        fontSize: fontSize.sm,
        textAlign: "center",
    },
    // Kit `.legend`: Inter 600 13, íconos de 14 y separación 6 × 14
    legend: {
        flexDirection: "row",
        flexWrap: "wrap",
        rowGap: 6,
        columnGap: 14,
        paddingHorizontal: spacing[4],
        paddingTop: spacing[3],
    },
    legendItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    legendLabel: {
        fontSize: fontSize.sm,
        fontFamily: nativeFont("body", 600),
    },
    weekHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[2],
        paddingHorizontal: spacing[4],
        paddingTop: spacing[2],
        paddingBottom: spacing[3],
    },
    monthLabelWrap: {
        flex: 1,
        alignItems: "flex-start",
    },
    monthLabelButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        minHeight: 44,
    },
    grow: {
        flex: 1,
    },
    sheetBody: {
        gap: spacing[3],
    },
    sheetMonthRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[2],
    },
    monthGrid: {
        gap: 6,
    },
    monthRow: {
        flexDirection: "row",
    },
    monthWeekday: {
        flex: 1,
        textAlign: "center",
        fontSize: 11.5,
        fontFamily: nativeFont("heading", 800),
        paddingBottom: 2,
    },
    monthCellSlot: {
        flex: 1,
        paddingHorizontal: 3,
    },
    monthCellOutside: {
        opacity: 0.4,
    },
    monthCellEmpty: {
        height: 44,
    },
    monthCell: {
        height: 44,
        borderRadius: 12,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
    },
    monthDay: {
        fontSize: 14,
        fontFamily: nativeFont("heading", 900),
    },
    monthIcons: {
        flexDirection: "row",
        gap: 1,
        height: 9,
    },
    sheetHint: {
        fontSize: fontSize.sm,
        fontFamily: nativeFont("body", 400),
        textAlign: "center",
    },
    monthLabel: {
        fontSize: fontSize.md,
        fontFamily: nativeFont("heading", 800),
    },
    todayLink: {
        minHeight: 44,
        justifyContent: "center",
        paddingHorizontal: spacing[2],
    },
    todayText: {
        fontSize: 14,
        fontFamily: nativeFont("heading", 800),
    },
    dayTitle: {
        fontSize: 21,
        lineHeight: 26,
        letterSpacing: -0.42,
        fontFamily: nativeFont("display", 600),
    },
});
