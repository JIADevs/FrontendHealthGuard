import type { ReactNode } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import Animated from "react-native-reanimated";
import { Check, MoreHorizontal } from "lucide-react-native";
import { Button } from "../../primitives/Button/Button.native";
import { spacing, nativeFont } from "../../tokens/tokens";
import { useAppTheme } from "../../tokens/ThemeProvider";
import { eventDetailLine, eventLabel, eventTimeLabel, type AgendaEvent } from "./mapCalendarApiToEvents";
import { eventMs, type DayPlan } from "./dayPlan";

type Med = Extract<AgendaEvent, { type: "medication" }>;

export interface FocusBarProps {
    isToday: boolean;
    /** Plan de hoy: en otro día la barra recuerda lo que falta hoy (L15, L17). `null` mientras no llegó. */
    todayPlan: DayPlan | null;
    /** «HOY, JUEVES 10» */
    todayLabel: string;
    /** First thing tomorrow, for «Mañana: Losartán 50 mg a las 7:00 a. m.» when today is done (L13). */
    tomorrowFirst?: AgendaEvent;
    takingCycleId?: string;
    onTake: (doses: Med[]) => void;
    /** «⋯»: la hoja de toma (No la tomé, Cambiar hora) o el detalle de la tarea */
    onMore: (event: AgendaEvent) => void;
    onOpen: (event: AgendaEvent) => void;
    onCompleteTask: (event: Extract<AgendaEvent, { type: "task" }>) => void;
    onCheckIn: () => void;
    onGoToday: () => void;
    onHeight?: (height: number) => void;
}

const upper = (s: string) => s.toUpperCase();

/** «45 minutos», «2 horas» */
function span(ms: number): string {
    const min = Math.max(1, Math.round(Math.abs(ms) / 60_000));
    if (min < 60) return min === 1 ? "1 minuto" : `${min} minutos`;
    const h = Math.round(min / 60);
    return h === 1 ? "1 hora" : `${h} horas`;
}

function tomorrowLine(event: AgendaEvent | undefined): string {
    if (!event) return "Nada más por hoy.";
    const time = eventMs(event) === null ? "" : ` a las ${eventTimeLabel(event)}`;
    return `Mañana: ${eventLabel(event)}${time}`;
}

/** «1 tableta», «Dra. Ruiz»: el detalle sin el tipo («Toma · », «Cita · »). */
function detail(event: AgendaEvent): string {
    return eventDetailLine(event).replace(/^(Toma|Cita|Examen|Tarea|Bienestar)( · )?/, "");
}

/**
 * Barra fija del pulgar (A + C, m12 L1–L24): lo que toca ahora con un solo botón de color y el avance del día (#1, #12, #29).
 * Lo que muestra lo decide `planDay`; aquí solo se dibuja.
 */
export function FocusBar(props: FocusBarProps) {
    const t = useAppTheme();
    const { isToday, todayPlan } = props;
    const plan = todayPlan;
    const focus = isToday ? plan?.focus ?? null : null;
    const late = focus?.kind === "late-take" || focus?.kind === "late-task";
    const allDone = focus?.kind === "all-done";

    let body: ReactNode = null;
    if (!isToday) {
        const left = plan ? pendingCount(plan) : null;
        const next = plan?.focus?.events[0];
        body = (
            <Row
                eyebrow={props.todayLabel}
                eyebrowColor={t.text.muted}
                title={left === null ? "Mirando otro día" : left === 0 ? "Hoy está todo al día" : left === 1 ? "Te falta 1 cosa" : `Te faltan ${left} cosas`}
                sub={next ? `Sigue: ${eventLabel(next)}, ${eventTimeLabel(next)}` : undefined}
                action={<Button variant="secondary" onPress={props.onGoToday}>Volver a hoy</Button>}
            />
        );
    } else if (focus && plan) {
        const first = focus.events[0];
        const now = Date.now();
        const at = first ? eventMs(first) : null;
        if (focus.kind === "take" || focus.kind === "late-take") {
            const doses = focus.events as Med[];
            const taking = doses.some((d) => d.cycleId === props.takingCycleId);
            body = (
                <Row
                    eyebrow={`${focus.kind === "late-take" ? "ATRASADA" : "AHORA"} · ${upper(eventTimeLabel(first!))}`}
                    eyebrowColor={focus.kind === "late-take" ? t.status.warningFg : t.accent.medFg}
                    title={doses.length > 1 ? `${doses.length} tomas a la vez` : eventLabel(first!)}
                    sub={
                        doses.length > 1
                            ? doses.map((d) => eventLabel(d).split(" ")[0]).join(" e ")
                            : [focus.kind === "late-take" && at !== null ? `Hace ${span(now - at)}` : null, detail(first!)].filter(Boolean).join(" · ")
                    }
                    more={focus.kind === "late-take" ? () => props.onMore(first!) : undefined}
                    open={doses.length === 1 ? () => props.onOpen(first!) : undefined}
                    action={
                        <Button
                            variant="success"
                            icon={<Check size={18} strokeWidth={3} color={t.text.onSolid} />}
                            loading={taking}
                            loadingLabel="Guardando…"
                            onPress={() => props.onTake(doses)}
                        >
                            {doses.length > 1 ? `Tomar las ${doses.length}` : "Tomar"}
                        </Button>
                    }
                />
            );
        } else if (focus.kind === "late-task" && first?.type === "task") {
            body = (
                <Row
                    eyebrow={`ATRASADA · ${upper(eventTimeLabel(first))}`}
                    eyebrowColor={t.status.warningFg}
                    title={eventLabel(first)}
                    sub="Tarea"
                    more={() => props.onMore(first)}
                    open={() => props.onOpen(first)}
                    action={
                        <Button icon={<Check size={18} strokeWidth={3} color={t.text.onSolid} />} onPress={() => props.onCompleteTask(first)}>
                            Completar
                        </Button>
                    }
                />
            );
        } else if (focus.kind === "appointment" && first) {
            body = (
                <Row
                    eyebrow={`HOY · ${upper(eventTimeLabel(first))}${at !== null ? ` · EN ${upper(span(at - now))}` : ""}`}
                    eyebrowColor={t.accent.calFg}
                    title={eventLabel(first)}
                    sub={detail(first) || undefined}
                    action={<Button onPress={() => props.onOpen(first)}>Ver la cita</Button>}
                />
            );
        } else if (focus.kind === "checkin") {
            body = (
                <Row
                    eyebrow="CUANDO QUIERAS"
                    eyebrowColor={t.accent.wellbeingFg}
                    title="¿Cómo te sientes hoy?"
                    sub="Registra tu estado de ánimo · 1 minuto"
                    action={<Button onPress={props.onCheckIn}>Hacer</Button>}
                />
            );
        } else if (focus.kind === "next" && first) {
            const action =
                first.type === "medication" ? (
                    <Button variant="secondary" loading={first.cycleId === props.takingCycleId} loadingLabel="Guardando…" onPress={() => props.onTake([first])}>
                        Tomar ahora
                    </Button>
                ) : first.type === "task" ? (
                    <Button variant="secondary" onPress={() => props.onCompleteTask(first)}>Completar</Button>
                ) : (
                    <Button variant="secondary" onPress={() => props.onOpen(first)}>
                        {first.type === "appointment" || first.type === "exam" ? "Ver la cita" : "Ver"}
                    </Button>
                );
            body = (
                <Row
                    eyebrow={`PRÓXIMO · ${upper(eventTimeLabel(first))}`}
                    eyebrowColor={first.type === "medication" ? t.accent.medFg : first.type === "task" ? t.accent.missionFg : t.accent.calFg}
                    title={eventLabel(first)}
                    sub={[at !== null ? `En ${span(at - now)}` : null, detail(first)].filter(Boolean).join(" · ")}
                    action={action}
                    open={() => props.onOpen(first)}
                />
            );
        } else if (allDone) {
            body = (
                <View style={styles.row}>
                    <Check size={28} strokeWidth={3} color={t.status.successFg} />
                    <View style={styles.copy}>
                        <Text style={[styles.allDone, { color: t.status.successFg }]}>¡Todo al día!</Text>
                        <Text style={[styles.sub, { color: t.text.muted }]}>{tomorrowLine(props.tomorrowFirst)}</Text>
                    </View>
                </View>
            );
        }
    }
    if (!body) return null;

    const progress = isToday && plan && plan.progress.total > 0 ? plan.progress : null;
    return (
        <Animated.View
            onLayout={(e) => props.onHeight?.(e.nativeEvent.layout.height)}
            style={[
                styles.bar,
                {
                    backgroundColor: allDone ? t.status.successBg : t.surface.bgCard,
                    borderTopColor: late ? t.status.warningFg : t.border.default,
                    borderTopWidth: late ? 3 : 1,
                },
            ]}
        >
            {body}
            {progress ? <Progress done={progress.done} total={progress.total} /> : null}
        </Animated.View>
    );
}

function pendingCount(plan: DayPlan): number {
    const listed = plan.groups.reduce((n, g) => n + g.events.length, 0);
    const inBar = plan.focus?.kind === "checkin" ? 1 : plan.focus?.kind === "all-done" ? 0 : plan.focus?.events.length ?? 0;
    return listed + inBar + (plan.checkInRow ? 1 : 0);
}

function Row({
    eyebrow,
    eyebrowColor,
    title,
    sub,
    action,
    more,
    open,
}: {
    eyebrow: string;
    eyebrowColor: string;
    title: string;
    sub?: string;
    action: ReactNode;
    more?: () => void;
    /** Tapping the text opens the event, as a row of the list does (QA #171, Flujo 15). */
    open?: () => void;
}) {
    const t = useAppTheme();
    return (
        <View style={styles.row}>
            <Pressable
                style={styles.copy}
                onPress={open}
                disabled={!open}
                accessibilityRole={open ? "button" : undefined}
                accessibilityLabel={open ? `${eyebrow}, ${title}${sub ? `, ${sub}` : ""}` : undefined}
                accessibilityHint={open ? "Abre el detalle" : undefined}
            >
                <Text style={[styles.eyebrow, { color: eyebrowColor }]}>{eyebrow}</Text>
                <Text style={[styles.title, { color: t.text.primary }]} numberOfLines={1}>
                    {title}
                </Text>
                {sub ? (
                    <Text style={[styles.sub, { color: t.text.muted }]} numberOfLines={1}>
                        {sub}
                    </Text>
                ) : null}
            </Pressable>
            <View style={styles.actions}>
                {more ? (
                    <Pressable
                        onPress={more}
                        accessibilityRole="button"
                        accessibilityLabel="Más opciones"
                        style={({ pressed }) => [styles.more, { borderColor: t.border.input, opacity: pressed ? 0.7 : 1 }]}
                    >
                        <MoreHorizontal size={20} strokeWidth={2.4} color={t.text.icon} />
                    </Pressable>
                ) : null}
                {action}
            </View>
        </View>
    );
}

function Progress({ done, total }: { done: number; total: number }) {
    const t = useAppTheme();
    return (
        <View style={styles.progress} accessible accessibilityLabel={`${done} de ${total} hechas hoy`}>
            <View style={[styles.track, { backgroundColor: t.border.default }]}>
                <View style={[styles.fill, { width: `${Math.round((done / total) * 100)}%`, backgroundColor: t.status.successGraphic }]} />
            </View>
            <Text style={[styles.count, { color: t.text.muted }]}>
                {done} de {total} hoy
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    bar: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingTop: 14,
        paddingHorizontal: spacing[4],
        paddingBottom: spacing[4],
        gap: spacing[3],
        boxShadow: "0 -10px 24px -10px rgba(15, 23, 42, 0.2)",
    },
    row: { flexDirection: "row", alignItems: "center", gap: spacing[3] },
    copy: { flex: 1, minWidth: 0 },
    eyebrow: { fontSize: 11, letterSpacing: 0.77, fontFamily: nativeFont("body", 600) },
    title: { fontSize: 17, lineHeight: 22, marginTop: 2, fontFamily: nativeFont("body", 600) },
    sub: { fontSize: 14, lineHeight: 20, fontFamily: nativeFont("body", 400) },
    allDone: { fontSize: 18, lineHeight: 22, letterSpacing: -0.36, fontFamily: nativeFont("body", 600) },
    actions: { flexDirection: "row", alignItems: "center", gap: spacing[2] },
    more: { width: 48, height: 48, borderRadius: 14, borderWidth: 1, alignItems: "center", justifyContent: "center" },
    progress: { flexDirection: "row", alignItems: "center", gap: spacing[2] },
    track: { flex: 1, height: 8, borderRadius: 4, overflow: "hidden" },
    fill: { height: 8, borderRadius: 4 },
    count: { fontSize: 13, fontFamily: nativeFont("body", 600), fontVariant: ["tabular-nums"] },
});
