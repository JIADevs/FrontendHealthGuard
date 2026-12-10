import type { AgendaEvent } from "./mapCalendarApiToEvents";

/**
 * Calendario «lo importante primero» (A + C, mockup m12 L1–L24): qué va en la barra fija de abajo
 * y cómo se agrupa el resto del día. Funciones puras: la pantalla solo dibuja lo que esto decide.
 */

type Med = Extract<AgendaEvent, { type: "medication" }>;
type Task = Extract<AgendaEvent, { type: "task" }>;
type Appt = Extract<AgendaEvent, { type: "appointment" | "exam" }>;

/** Más de esto pasada la hora, la toma o la tarea está atrasada (rótulo ámbar y «⋯»). */
const LATE_AFTER_MS = 30 * 60_000;
/** Una cita entra en la barra cuando falta esto o menos. */
const APPT_SOON_MS = 3 * 60 * 60_000;
const APPT_DONE = new Set(["ASISTI", "COMPLETED", "CANCELADA", "CANCELLED", "NO_ASISTI", "RESCHEDULED"]);

/** Hora del evento en ms, o `null` si no tiene hora (cita de todo el día). */
export function eventMs(event: AgendaEvent): number | null {
    let ms: number;
    if (event.type === "medication") ms = new Date(`${event.dayKey}T${event.intakeTime}`).getTime();
    else if (event.type === "task") ms = new Date(event.data.startAt).getTime();
    else if (event.type === "checkin") ms = new Date(event.data.recordedAt).getTime();
    else {
        if (!event.data.time || !event.data.date) return null;
        ms = new Date(`${event.data.date.slice(0, 10)}T${event.data.time.slice(0, 5)}:00`).getTime();
    }
    return Number.isFinite(ms) ? ms : null;
}

/** Ya resuelto: toma tomada o no tomada, tarea completada, check-in registrado, cita cerrada. */
export function isResolved(event: AgendaEvent): boolean {
    if (event.type === "medication") return event.intake?.status === "TAKEN" || event.intake?.status === "NOT_TAKEN";
    if (event.type === "task") return event.data.status === "completed";
    if (event.type === "checkin") return true;
    return APPT_DONE.has(event.data.status ?? "");
}

export type FocusKind = "take" | "late-take" | "late-task" | "appointment" | "checkin" | "next" | "all-done";

export interface DayFocus {
    kind: FocusKind;
    /** Lo que la barra resuelve: no se repite en la lista (#42). Vacío para el check-in o «todo al día». */
    events: AgendaEvent[];
}

export interface DayGroup {
    key: "morning" | "afternoon" | "night" | "anytime";
    events: AgendaEvent[];
}

export interface DayPlan {
    focus: DayFocus | null;
    groups: DayGroup[];
    done: AgendaEvent[];
    /** El check-in de hoy falta y la barra muestra otra cosa: va como fila en «Cuando puedas hoy». */
    checkInRow: boolean;
    /** Avance del día: hechas de las que se pueden marcar (tomas, tareas y el check-in). */
    progress: { done: number; total: number };
}

const countable = (e: AgendaEvent) => e.type === "medication" || e.type === "task" || e.type === "checkin";

function groupKey(event: AgendaEvent): DayGroup["key"] {
    const ms = eventMs(event);
    if (ms === null) return "anytime";
    const h = new Date(ms).getHours();
    return h < 12 ? "morning" : h < 18 ? "afternoon" : "night";
}

function pickFocus(pending: AgendaEvent[], checkInPending: boolean, now: number): DayFocus {
    const due = pending
        .filter((e): e is Med => e.type === "medication" && (eventMs(e) ?? Infinity) <= now)
        .sort((a, b) => (eventMs(a) ?? 0) - (eventMs(b) ?? 0));
    if (due.length > 0) {
        const slot = eventMs(due[0]!)!;
        const together = due.filter((e) => eventMs(e) === slot);
        return { kind: now - slot > LATE_AFTER_MS ? "late-take" : "take", events: together };
    }
    const lateTask = pending.find((e): e is Task => e.type === "task" && (eventMs(e) ?? Infinity) + LATE_AFTER_MS < now);
    if (lateTask) return { kind: "late-task", events: [lateTask] };
    const appt = pending.find((e): e is Appt => {
        if (e.type !== "appointment" && e.type !== "exam") return false;
        const ms = eventMs(e);
        return ms !== null && ms > now && ms - now <= APPT_SOON_MS;
    });
    if (appt) return { kind: "appointment", events: [appt] };
    if (checkInPending) return { kind: "checkin", events: [] };
    const next = pending
        .filter((e) => (eventMs(e) ?? -Infinity) > now)
        .sort((a, b) => (eventMs(a) ?? 0) - (eventMs(b) ?? 0))[0];
    if (next) return { kind: "next", events: [next] };
    return { kind: "all-done", events: [] };
}

export function planDay(events: AgendaEvent[], { isToday, now = Date.now() }: { isToday: boolean; now?: number }): DayPlan {
    const sorted = [...events].sort((a, b) => (eventMs(a) ?? Infinity) - (eventMs(b) ?? Infinity));
    const checkInPending = isToday && !sorted.some((e) => e.type === "checkin");
    const resolved = sorted.filter(isResolved);
    const pending = sorted.filter((e) => !isResolved(e));
    const focus = isToday ? pickFocus(pending, checkInPending, now) : null;
    const inBar = new Set(focus?.events ?? []);
    // Hoy, lo hecho se pliega al final (#45); otro día se lee como registro, cada fila con su estado.
    const listed = isToday ? pending.filter((e) => !inBar.has(e)) : sorted;
    const checkInRow = checkInPending && focus?.kind !== "checkin";
    const order: DayGroup["key"][] = ["morning", "afternoon", "anytime", "night"];
    const groups = order
        .map((key) => ({ key, events: listed.filter((e) => groupKey(e) === key) }))
        .filter((g) => g.events.length > 0 || (g.key === "anytime" && checkInRow));
    const total = sorted.filter(countable).length + (checkInPending ? 1 : 0);
    return {
        focus,
        groups,
        done: isToday ? resolved : [],
        checkInRow,
        progress: { done: resolved.filter(countable).length, total },
    };
}

export function groupLabel(key: DayGroup["key"], isToday: boolean): string {
    if (isToday) return { morning: "ESTA MAÑANA", afternoon: "ESTA TARDE", night: "ESTA NOCHE", anytime: "CUANDO PUEDAS HOY" }[key];
    return { morning: "EN LA MAÑANA", afternoon: "EN LA TARDE", night: "EN LA NOCHE", anytime: "SIN HORA" }[key];
}
