import { useState, type ReactNode } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { CalendarDays, Check, CheckSquare, ChevronDown, ChevronRight, Heart, Pill, X } from "lucide-react-native";
import { PressableScale } from "../../motion/motion.native";
import { elevation, radii, spacing, nativeFont } from "../../tokens/tokens";
import { useAppTheme } from "../../tokens/ThemeProvider";
import { eventDetailLine, eventKey, eventLabel, eventTimeLabel, type AgendaEvent } from "./mapCalendarApiToEvents";
import { groupLabel, isResolved, type DayPlan } from "./dayPlan";
import { SwipeRow } from "../../containers/SwipeRow/SwipeRow.native";
import { CardOptionsButton } from "../../primitives/IconButton/IconButton.native";
import type { SwipeAction, SwipeHaptic } from "../../containers/SwipeRow/SwipeRow.types";

/**
 * Swipe actions of a day row (MASTER §7, mockup module 14 v2.35): the app decides them per event.
 * `null` (check-in, a registered dose…) leaves the row without swipe.
 */
export interface AgendaEventSwipe {
    endActions?: SwipeAction[];
    startAction?: SwipeAction;
    /** Long press: the «Más» sheet */
    onLongPress?: () => void;
    /** First-time discovery (§4b «Descubrir») */
    peek?: boolean;
}

interface DayPlanListProps {
    plan: DayPlan;
    isToday: boolean;
    onEventPress?: (event: AgendaEvent) => void;
    /** The pending check-in row («¿Cómo te sientes hoy?») */
    onCheckIn?: () => void;
    eventSwipe?: (event: AgendaEvent) => AgendaEventSwipe | null;
    /** Opens the row's «Más» sheet from its «›» button (#169); `undefined` = the row has no sheet */
    eventMore?: (event: AgendaEvent) => (() => void) | undefined;
    onSwipeHaptic?: (kind: SwipeHaptic) => void;
}

/**
 * Lista del día A + C (mockup m12 «lo importante primero»): grupos con nombre (#41) en tarjetas, filas neutras con
 * el ícono del módulo en un tile gris (#117) y enteras tocables (#13); lo hecho plegado al final (#45).
 */
export function DayPlanList({ plan, isToday, onEventPress, onCheckIn, eventSwipe, eventMore, onSwipeHaptic }: DayPlanListProps) {
    const t = useAppTheme();
    const nothingLeft = plan.groups.length === 0;
    // Con todo hecho, lo hecho queda abierto: ya no hay otra cosa que mostrar (L13).
    const [doneOpen, setDoneOpen] = useState(false);
    const open = doneOpen || nothingLeft;

    const row = (event: AgendaEvent, index: number) => (
        <EventRow
            key={eventKey(event, index)}
            event={event}
            index={index}
            onPress={() => onEventPress?.(event)}
            swipe={eventSwipe?.(event) ?? null}
            onMore={eventMore?.(event)}
            onSwipeHaptic={onSwipeHaptic}
        />
    );

    return (
        <View style={styles.list}>
            {plan.groups.map((group) => {
                const withCheckIn = group.key === "anytime" && plan.checkInRow;
                return (
                    <Group key={group.key} label={groupLabel(group.key, isToday)}>
                        {withCheckIn ? (
                            <PlainRow icon="checkin" title="¿Cómo te sientes hoy?" meta="Bienestar · 1 minuto" onPress={onCheckIn} />
                        ) : null}
                        {group.events.map((event, i) => row(event, i + (withCheckIn ? 1 : 0)))}
                    </Group>
                );
            })}

            {plan.done.length > 0 ? (
                open ? (
                    <Group label={`HECHO HOY · ${plan.done.length}`} onLabelPress={nothingLeft ? undefined : () => setDoneOpen(false)}>
                        {plan.done.map(row)}
                    </Group>
                ) : (
                    <PressableScale
                        onPress={() => setDoneOpen(true)}
                        accessibilityRole="button"
                        accessibilityLabel={`Hecho hoy, ${plan.done.length}. Ver lo hecho`}
                        style={[styles.card, styles.doneLine, { backgroundColor: t.surface.bgCard }]}
                    >
                        <Check size={20} strokeWidth={3} color={t.status.successFg} />
                        <View style={styles.copy}>
                            <Text style={[styles.title, { color: t.text.primary }]}>Hecho hoy · {plan.done.length}</Text>
                            <Text style={[styles.meta, { color: t.text.muted }]} numberOfLines={1}>
                                {doneSummary(plan.done)}
                            </Text>
                        </View>
                        <ChevronDown size={18} strokeWidth={2.4} color={t.text.muted} />
                    </PressableScale>
                )
            ) : null}
        </View>
    );
}

/**
 * L13: «7:00 a. m. · Toma» when done (the «✓ Hecho» on the right already says it, so no «Tomado» or
 * «Completada»; «Tomado tarde» stays), and «Bien · 8:12 a. m.» for the mood.
 */
function rowMeta(event: AgendaEvent, resolved: boolean): string {
    const detail = eventDetailLine(event);
    if (event.type === "checkin") return [detail.replace(/^Bienestar( · )?/, ""), eventTimeLabel(event)].filter(Boolean).join(" · ");
    return `${eventTimeLabel(event)} · ${resolved ? detail.replace(/ · (Tomado|Completada)$/, "") : detail}`;
}

function doneSummary(done: AgendaEvent[]): string {
    if (done.length === 1) return `${eventLabel(done[0]!)} · ${eventTimeLabel(done[0]!)}`;
    return done.map((e) => eventLabel(e).split(" ")[0]).join(" · ");
}

function Group({ label, children, onLabelPress }: { label: string; children: ReactNode; onLabelPress?: () => void }) {
    const t = useAppTheme();
    const eyebrow = (
        <Text style={[styles.eyebrow, { color: t.text.muted }]} accessibilityRole="header">
            {label}
        </Text>
    );
    return (
        <View style={styles.group}>
            {onLabelPress ? (
                <Pressable onPress={onLabelPress} accessibilityRole="button" hitSlop={8}>
                    {eyebrow}
                </Pressable>
            ) : (
                eyebrow
            )}
            {/* One card per row, 8 px apart (#169) */}
            <View style={styles.groupRows}>{children}</View>
        </View>
    );
}

export type ModuleKind = "medication" | "appointment" | "checkin" | "task";

export function moduleKind(event: AgendaEvent): ModuleKind {
    return event.type === "exam" ? "appointment" : event.type;
}

/** Tile gris con el ícono en el color de su módulo: el Calendario es la vista que mezcla módulos. */
export function ModuleTile({ kind }: { kind: ModuleKind }) {
    const t = useAppTheme();
    const icon = { size: 19, strokeWidth: 2.2 };
    return (
        <View style={[styles.tile, { backgroundColor: t.surface.muted }]}>
            {kind === "medication" ? (
                <Pill {...icon} color={t.accent.medFg} />
            ) : kind === "appointment" ? (
                <CalendarDays {...icon} color={t.accent.calFg} />
            ) : kind === "checkin" ? (
                <Heart {...icon} color={t.accent.wellbeingFg} />
            ) : (
                <CheckSquare {...icon} color={t.accent.missionFg} />
            )}
        </View>
    );
}

function PlainRow({
    icon,
    title,
    meta,
    trailing,
    done,
    status,
    nested,
    onPress,
    onMore,
}: {
    /** Inside a SwipeRow, which carries the label: keep VoiceOver from reading the row twice */
    nested?: boolean;
    icon: ModuleKind;
    title: string;
    meta: string;
    trailing?: ReactNode;
    done?: boolean;
    /** Read after the meta: «hecho» left the visible meta for the «✓ Hecho» tag, VoiceOver still says it */
    status?: string;
    onPress?: () => void;
    /** «›» as its own button that opens the «Más» sheet (#169); without it the «›» only says the row opens */
    onMore?: () => void;
}) {
    const t = useAppTheme();
    return (
        <PressableScale
            onPress={onPress}
            accessible={!nested}
            accessibilityRole="button"
            accessibilityLabel={[title, meta, status].filter(Boolean).join(", ")}
            style={[styles.card, styles.row, { backgroundColor: t.surface.bgCard }]}
        >
            <ModuleTile kind={icon} />
            <View style={styles.copy}>
                <Text style={[styles.title, { color: done ? t.text.secondary : t.text.primary }]} numberOfLines={2}>
                    {title}
                </Text>
                <Text style={[styles.meta, { color: t.text.muted }]} numberOfLines={2}>
                    {meta}
                </Text>
            </View>
            {trailing}
            {onMore ? (
                <CardOptionsButton accessibilityLabel={`Opciones de ${title}`} onPress={onMore} />
            ) : (
                <ChevronRight size={18} strokeWidth={2.4} color={t.text.muted} />
            )}
        </PressableScale>
    );
}

function EventRow({
    event,
    index,
    onPress,
    onMore,
    swipe,
    onSwipeHaptic,
}: {
    event: AgendaEvent;
    index: number;
    onPress: () => void;
    onMore?: () => void;
    swipe: AgendaEventSwipe | null;
    onSwipeHaptic?: (kind: SwipeHaptic) => void;
}) {
    const t = useAppTheme();
    const resolved = isResolved(event);
    const missed = event.type === "medication" && event.intake?.status === "NOT_TAKEN";
    const meta = rowMeta(event, resolved);
    const status = resolved && !missed ? "hecho" : undefined;
    // Estado en texto e ícono, nunca solo color (#117): «✓ Hecho» o el ✕ de «No tomada» (el motivo va en el metadato).
    const trailing = missed ? (
        <View accessibilityLabel="No tomada" style={[styles.missed, { backgroundColor: t.status.errorBg }]}>
            <X size={15} strokeWidth={3} color={t.status.errorFg} />
        </View>
    ) : resolved ? (
        <View style={styles.doneTag}>
            <Check size={15} strokeWidth={3} color={t.status.successFg} />
            <Text style={[styles.doneText, { color: t.status.successFg }]}>Hecho</Text>
        </View>
    ) : isDosePending(event) ? (
        <Text style={[styles.pendingText, { color: t.text.muted }]}>Sin registro</Text>
    ) : undefined;
    const swipes = !!swipe && ((swipe.endActions?.length ?? 0) > 0 || !!swipe.startAction);
    const content = (
        <PlainRow
            nested={swipes}
            icon={moduleKind(event)}
            title={eventLabel(event)}
            meta={meta}
            trailing={trailing}
            done={resolved}
            status={status}
            onPress={onPress}
            onMore={onMore}
        />
    );
    if (!swipes || !swipe) return content;
    return (
        <SwipeRow
            id={eventKey(event, index)}
            accessibilityLabel={[eventLabel(event), meta, status].filter(Boolean).join(", ")}
            onPress={onPress}
            endActions={swipe.endActions}
            startAction={swipe.startAction}
            onLongPress={swipe.onLongPress}
            onHaptic={onSwipeHaptic}
            peek={swipe.peek}
        >
            {content}
        </SwipeRow>
    );
}

/** A dose whose time came and has no answer yet: the row swipes to «Tomar». */
export function isDosePending(event: AgendaEvent): boolean {
    if (event.type !== "medication" || isResolved(event)) return false;
    const slot = new Date(`${event.dayKey}T${event.intakeTime}`).getTime();
    return !(Number.isFinite(slot) && slot > Date.now());
}

const styles = StyleSheet.create({
    list: {
        gap: spacing[4],
        paddingHorizontal: spacing[4],
        paddingBottom: spacing[3],
    },
    group: { gap: 6 },
    eyebrow: { fontSize: 11, letterSpacing: 0.77, fontFamily: nativeFont("body", 600) },
    card: {
        borderRadius: radii.cardTight,
        borderWidth: 1,
        borderColor: elevation.cardBorder,
        boxShadow: elevation.card,
    },
    groupRows: { gap: spacing[2] },
    doneLine: { flexDirection: "row", alignItems: "center", gap: spacing[3], minHeight: 64, paddingHorizontal: 14, paddingVertical: 10 },
    row: { flexDirection: "row", alignItems: "center", gap: spacing[3], minHeight: 64, paddingHorizontal: 14, paddingVertical: 10 },
    tile: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
    copy: { flex: 1, gap: 2 },
    title: { fontSize: 16, lineHeight: 21, fontFamily: nativeFont("body", 600) },
    meta: { fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 400) },
    doneTag: { flexDirection: "row", alignItems: "center", gap: 4 },
    pendingText: { fontSize: 13, fontFamily: nativeFont("body", 600) },
    doneText: { fontSize: 14, fontFamily: nativeFont("body", 600) },
    missed: { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" },
});
