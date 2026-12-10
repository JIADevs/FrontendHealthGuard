import { useMemo } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { spacing, nativeFont, useAppTheme } from "@helu/ui";
import type { ThemeContextValue } from "@helu/ui";
import type { MoodEnum } from "@helu/api";
import { MOOD_CONFIG, MOOD_ORDER } from "./moodConfig";
import { HeluMood } from "../brand/HeluMood";

interface MoodPickerProps {
    value: MoodEnum | null;
    onChange: (mood: MoodEnum) => void;
}

/**
 * Helu in five moods, Muy mal → Excelente, each with its flag and label (A + C «¿Cómo te sientes hoy?»).
 * The chosen one gets the brand tint and border (A + C: no bounce).
 */
export function MoodPicker({ value, onChange }: MoodPickerProps) {
    return (
        <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel="¿Cómo te sientes hoy?">
            {MOOD_ORDER.map((mood) => (
                <MoodOption key={mood} mood={mood} selected={value === mood} onPress={() => onChange(mood)} />
            ))}
        </View>
    );
}

function MoodOption({ mood, selected, onPress }: { mood: MoodEnum; selected: boolean; onPress: () => void }) {
    const t = useAppTheme();
    const themed = useMemo(() => makeThemed(t), [t]);
    const { label } = MOOD_CONFIG[mood];

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="radio"
            accessibilityLabel={label}
            accessibilityState={{ selected }}
            style={styles.pressable}
        >
            <Animated.View style={[styles.option, selected ? themed.optionSelected : themed.optionIdle]}>
                <HeluMood mood={MOOD_ORDER.indexOf(mood)} height={44} />
                <Text style={[styles.label, { color: selected ? t.brand.solid : t.text.muted }]} numberOfLines={1}>
                    {label}
                </Text>
            </Animated.View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: spacing[1],
    },
    pressable: { flex: 1 },
    option: {
        alignItems: "center",
        gap: spacing[1],
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 2,
    },
    label: { fontSize: 11, letterSpacing: -0.11, fontFamily: nativeFont("body", 600) },
});

function makeThemed(t: ThemeContextValue) {
    return StyleSheet.create({
        optionIdle: { borderColor: "transparent" },
        optionSelected: { backgroundColor: t.brand.tint, borderColor: t.brand.solid },
    });
}
