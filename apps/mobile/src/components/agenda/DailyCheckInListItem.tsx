import { useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { PressableScale, Skeleton, elevation, formatClock, nativeFont, radii, spacing, useAppTheme } from "@helu/ui";
import type { ThemeContextValue } from "@helu/ui";
import type { DailyCheckIn } from "@helu/api";
import { MOOD_CONFIG, MOOD_ORDER } from "./moodConfig";
import { HeluMood } from "../brand/HeluMood";

interface DailyCheckInListItemProps {
    checkIn: DailyCheckIn;
    /** «Hoy», «Ayer», «Sáb 31 oct»: shown before the time */
    day?: string;
    onEdit?: (checkIn: DailyCheckIn) => void;
}

/**
 * Check-in row (mockup Bienestar · `checkItem`): a card with Helu in the mood's pose and flag, the mood and the time.
 * The meta is «Hoy · 8:12 a. m.» (day, time, then the note). Tapping the card edits it.
 */
export function DailyCheckInListItem({ checkIn, day, onEdit }: DailyCheckInListItemProps) {
    const t = useAppTheme();
    const styles = useMemo(() => makeStyles(t), [t]);

    const { label } = MOOD_CONFIG[checkIn.mood];
    const time = [day, formatClock(new Date(checkIn.recordedAt))].filter(Boolean).join(" · ");

    const body = (
        <View style={styles.card}>
            <HeluMood mood={MOOD_ORDER.indexOf(checkIn.mood)} height={44} />
            <View style={styles.body}>
                <Text style={styles.moodLabel}>{label}</Text>
                <Text style={styles.meta} numberOfLines={2}>
                    {checkIn.notes ? `${time} · ${checkIn.notes}` : time}
                </Text>
            </View>
            {onEdit ? <ChevronRight size={18} color={t.text.muted} /> : null}
        </View>
    );

    if (!onEdit) {
        return (
            <View style={styles.wrap} accessible accessibilityLabel={`Estado de ánimo: ${label}, ${time}`}>
                {body}
            </View>
        );
    }

    return (
        <PressableScale
            style={styles.wrap}
            onPress={() => onEdit(checkIn)}
            accessibilityRole="button"
            accessibilityLabel={`Estado de ánimo: ${label}, ${time}`}
            accessibilityHint="Ábrelo para editarlo"
        >
            {body}
        </PressableScale>
    );
}

function makeStyles(t: ThemeContextValue) {
    return StyleSheet.create({
        wrap: { paddingHorizontal: spacing[4] },
        // A + C card (tight): radius, hairline and soft shadow from the kit
        card: {
            flexDirection: "row",
            alignItems: "center",
            gap: spacing[3],
            padding: spacing[3],
            minHeight: 64,
            borderRadius: radii.cardTight,
            borderWidth: 1,
            borderColor: elevation.cardBorder,
            backgroundColor: t.surface.bgCard,
            boxShadow: elevation.card,
        },
        body: { flex: 1, gap: 2 },
        moodLabel: { fontSize: 16, lineHeight: 21, fontFamily: nativeFont("body", 600), color: t.text.primary },
        meta: { fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 400), color: t.text.muted },
    });
}

/** A check-in row while it loads (§6c): same compact card, Helu's slot, two lines and «›». */
export function DailyCheckInListItemSkeleton() {
    const t = useAppTheme();
    const styles = useMemo(() => makeStyles(t), [t]);
    return (
        <View style={styles.card}>
            <Skeleton width={49} height={44} radius={14} />
            <View style={[styles.body, { gap: 6 }]}>
                <Skeleton width="30%" height={15} />
                <Skeleton width="22%" height={13} />
            </View>
            <Skeleton width={8} height={14} radius={2} />
        </View>
    );
}
