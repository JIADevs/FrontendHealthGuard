import { useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import type { DailyCheckIn } from "@helu/api";
import { useDailyCheckInsQuery } from "@helu/api/hooks";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Polygon } from "react-native-svg";
import { Skeleton, SkeletonGroup, elevation, localDateKey, nativeFont, radii, spacing, useAppTheme, useSkeletonVisible } from "@helu/ui";
import type { ThemeContextValue } from "@helu/ui";
import { MOOD_CONFIG, MOOD_ORDER } from "./moodConfig";
import { HeluMood, MOOD_COLORS } from "../brand/HeluMood";

const WEEKDAY_INITIALS = ["D", "L", "M", "M", "J", "V", "S"];
/** A + C chart: always 118 px tall; one bar per day whose height is the number of check-ins, scaled so the busiest day fills it (QA #171, Flujo 5). */
const CHART_H = 118;
const MIN_BAR = 16;

interface MoodDay {
    key: string;
    label: string;
    /** Every check-in of the day, as an index into MOOD_ORDER, worst first (the best ends on top). */
    moods: number[];
}

/** The last 7 days (oldest first, today last) with the latest mood logged each day. */
function useMoodWeek() {
    // Whole local days, so the query key stays the same across remounts during the day.
    const range = useMemo(() => {
        const start = new Date();
        start.setHours(0, 0, 0, 0);
        start.setDate(start.getDate() - 6);
        const end = new Date();
        end.setHours(23, 59, 59, 999);
        return { startDate: start.toISOString(), endDate: end.toISOString(), start };
    }, []);
    const query = useDailyCheckInsQuery({ page: 1, limit: 50, startDate: range.startDate, endDate: range.endDate });

    const days = useMemo<MoodDay[]>(() => {
        const byDay = new Map<string, number[]>();
        for (const checkIn of query.data?.items ?? []) {
            const key = localDateKey(new Date(checkIn.recordedAt));
            byDay.set(key, [...(byDay.get(key) ?? []), MOOD_ORDER.indexOf(checkIn.mood)]);
        }
        return Array.from({ length: 7 }, (_, i) => {
            const day = new Date(range.start);
            day.setDate(day.getDate() + i);
            const key = localDateKey(day);
            const moods = (byDay.get(key) ?? []).sort((a, b) => a - b);
            return { key, label: i === 6 ? "Hoy" : WEEKDAY_INITIALS[day.getDay()], moods };
        });
    }, [query.data, range.start]);

    const latest = useMemo(() => {
        const items = query.data?.items ?? [];
        return items.reduce<DailyCheckIn | undefined>((best, c) => (!best || c.recordedAt > best.recordedAt ? c : best), undefined);
    }, [query.data]);

    return { days, latest, isLoading: query.isLoading };
}

/**
 * «TU BIENESTAR · Cómo te sentiste últimamente» (A + C Bienestar): Helu in the latest mood, a color legend and
 * one bar per day for the last week. The bar's height is the number of check-ins and its color goes from the
 * day's worst mood (bottom) to its best (top); the value is also in the label, never only in color.
 * The title and legend are local, so only the bars are a skeleton while loading.
 */
export function WellbeingSummary() {
    const t = useAppTheme();
    const styles = useMemo(() => makeStyles(t), [t]);
    const { days, latest, isLoading } = useMoodWeek();
    const showSkeleton = useSkeletonVisible(isLoading);
    // One scale for the whole week: the busiest day fits the chart exactly.
    const unit = CHART_H / Math.max(1, ...days.map((d) => d.moods.length));

    return (
        <View style={styles.card}>
            <View style={styles.headRow}>
                <View style={styles.headText}>
                    <Text style={styles.eyebrow}>TU BIENESTAR</Text>
                    <Text style={styles.title} accessibilityRole="header">Cómo te sentiste últimamente</Text>
                </View>
                {latest ? (
                    <View style={styles.latest} accessible accessibilityLabel={`Último registro: ${MOOD_CONFIG[latest.mood].label}`}>
                        <HeluMood mood={MOOD_ORDER.indexOf(latest.mood)} height={40} />
                        <Text style={styles.latestLabel}>{MOOD_CONFIG[latest.mood].label}</Text>
                    </View>
                ) : null}
            </View>

            <View style={styles.legend} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                {MOOD_ORDER.map((mood, i) => (
                    <View key={mood} style={styles.legendItem}>
                        {/* A + C legend: a small pennant per mood (`.mood-sw`, 11×12), not a square (#169). */}
                        <Svg width={11} height={12}>
                            <Polygon points="0,0 11,6 0,12" fill={MOOD_COLORS[i]} />
                        </Svg>
                        <Text style={styles.legendText}>{MOOD_CONFIG[mood].label}</Text>
                    </View>
                ))}
            </View>

            {showSkeleton ? (
                <SkeletonGroup label="Cargando tu semana" style={styles.bars}>
                    {days.map((day) => (
                        <View key={day.key} style={styles.barCol}>
                            <Skeleton width={16} height={MIN_BAR * 3} />
                        </View>
                    ))}
                </SkeletonGroup>
            ) : (
                <View style={styles.bars}>
                    {days.map((day) => (
                        <MoodBar key={day.key} day={day} unit={unit} styles={styles} />
                    ))}
                </View>
            )}
            <View style={styles.dayRow}>
                {days.map((day) => (
                    <Text key={day.key} style={styles.dayLabel}>{day.label}</Text>
                ))}
            </View>
        </View>
    );
}

function MoodBar({ day, unit, styles }: { day: MoodDay; unit: number; styles: ReturnType<typeof makeStyles> }) {
    if (day.moods.length === 0) {
        return (
            <View style={styles.barCol} accessible accessibilityLabel={`${day.label}: sin registro`}>
                <View style={styles.barEmpty} />
            </View>
        );
    }
    const counts = MOOD_ORDER.map((mood, i) => ({ label: MOOD_CONFIG[mood].label, n: day.moods.filter((m) => m === i).length }))
        .filter((c) => c.n > 0)
        .reverse();
    const label = `${day.label}: ${counts.map((c) => `${c.n} ${c.label.toLowerCase()}`).join(", ")}`;
    const height = Math.max(MIN_BAR, Math.round(day.moods.length * unit));
    const colors = day.moods.map((m) => MOOD_COLORS[m]!);
    return (
        <View style={styles.barCol} accessible accessibilityRole="image" accessibilityLabel={label}>
            {new Set(day.moods).size === 1 ? (
                <View style={[styles.bar, { height, backgroundColor: colors[0] }]} />
            ) : (
                <LinearGradient
                    colors={colors as [string, string, ...string[]]}
                    locations={colors.map((_, i) => (i + 0.5) / colors.length) as [number, number, ...number[]]}
                    start={{ x: 0, y: 1 }}
                    end={{ x: 0, y: 0 }}
                    style={[styles.bar, { height }]}
                />
            )}
        </View>
    );
}

function makeStyles(t: ThemeContextValue) {
    return StyleSheet.create({
        // A + C card: radius 20, hairline and soft shadow from the kit
        card: {
            marginHorizontal: spacing[4],
            marginTop: spacing[3],
            padding: spacing[4],
            gap: spacing[3],
            borderRadius: radii.card,
            borderWidth: 1,
            borderColor: elevation.cardBorder,
            backgroundColor: t.surface.bgCard,
            boxShadow: elevation.card,
        },
        headRow: { flexDirection: "row", alignItems: "center", gap: spacing[3] },
        headText: { flex: 1, gap: 2 },
        eyebrow: { fontSize: 11, letterSpacing: 0.77, fontFamily: nativeFont("body", 600), color: t.text.muted },
        title: { fontSize: 18, lineHeight: 22, letterSpacing: -0.36, fontFamily: nativeFont("body", 600), color: t.text.primary },
        latest: { alignItems: "center", gap: 4 },
        latestLabel: { fontSize: 13, fontFamily: nativeFont("body", 600), color: t.text.label },
        legend: { flexDirection: "row", flexWrap: "wrap", columnGap: spacing[3], rowGap: spacing[1] },
        legendItem: { flexDirection: "row", alignItems: "center", gap: 4 },
        legendText: { fontSize: 13, fontFamily: nativeFont("body", 500), color: t.text.muted },
        bars: { flexDirection: "row", alignItems: "flex-end", gap: spacing[2], height: CHART_H },
        barCol: { flex: 1, height: "100%", alignItems: "center", justifyContent: "flex-end" },
        bar: { width: 16, borderRadius: 5 },
        barEmpty: { width: 16, height: 6, borderRadius: 3, backgroundColor: t.border.default },
        dayRow: { flexDirection: "row", gap: spacing[2] },
        dayLabel: {
            flex: 1,
            textAlign: "center",
            fontSize: 12,
            fontFamily: nativeFont("body", 600),
            color: t.text.muted,
        },
    });
}
