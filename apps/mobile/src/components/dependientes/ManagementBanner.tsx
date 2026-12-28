import { Pressable, StatusBar, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuthStore } from "@helu/stores";
import { useDelegationContextColorsQuery, useManagedUsersQuery } from "@helu/api/hooks";
import { colors, motion, nativeFont, spacing } from "@helu/ui";
import { initialsOf } from "./PersonCard";
import { resolveDelegationRingColor } from "./colorTokens";
import { displayName } from "../../lib/displayName";
import { navigateTo } from "../../navigation/navigationRef";
import { useIsOnline } from "../states/OfflineBanner";

/**
 * Mockup «Modo gestión» (module 8): a band in the managed person's color stays at the top while you
 * manage someone — «Gestionando a Juan Pérez · Salir». It used to leave after one second, which made it
 * easy to create things in the wrong account and hard to find the way back (QA #171, Flujos 11 and 24).
 * It sits above the screens like the offline band, so it never covers a header. No mascot here (m9 rule).
 */
export function ManagementBanner() {
  const insets = useSafeAreaInsets();
  const online = useIsOnline();
  const isManaging = useAuthStore((s) => s.isManaging);
  const activePatientId = useAuthStore((s) => s.activePatientId);
  const switchPatientContext = useAuthStore((s) => s.switchPatientContext);
  const managed = useManagedUsersQuery().data ?? [];
  const contextColors = useDelegationContextColorsQuery().data ?? {};

  if (!isManaging || !activePatientId) return null;

  const index = managed.findIndex((d) => (d.dependentUserId ?? d.id) === activePatientId);
  const person = index >= 0 ? managed[index] : undefined;
  const name = displayName(person?.linkedUserName, person?.linkedUserEmail, "otra cuenta");
  const color = resolveDelegationRingColor(contextColors, activePatientId, Math.max(index, 0));
  const exit = () => {
    switchPatientContext(null);
    navigateTo("MainTabs");
  };

  return (
    <Animated.View
      entering={FadeIn.duration(motion.base)}
      exiting={FadeOut.duration(motion.base)}
      // The offline band above already covers the status bar.
      style={[styles.banner, { backgroundColor: color, paddingTop: (online ? insets.top : 0) + spacing[2] }]}
      accessibilityLiveRegion="polite"
    >
      {/* White status bar text over the person's color. */}
      {online ? <StatusBar barStyle="light-content" /> : null}
      <View style={styles.avatar}>
        <Text style={styles.initials}>{initialsOf(name)}</Text>
      </View>
      <Text style={styles.title} numberOfLines={1} accessibilityLabel={`Gestionando a ${name}. Todo lo que hagas queda en su cuenta.`}>
        Gestionando a {name}
      </Text>
      <Pressable
        onPress={exit}
        hitSlop={8}
        style={({ pressed }) => [styles.exit, pressed && { opacity: 0.7 }]}
        accessibilityRole="button"
        accessibilityLabel="Salir del modo gestión"
        accessibilityHint="Vuelve a tu cuenta"
      >
        <Text style={styles.exitText}>Salir</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[2],
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: { color: colors.white, fontSize: 11, fontFamily: nativeFont("heading", 900) },
  title: { flex: 1, minWidth: 0, color: colors.white, fontSize: 14, fontFamily: nativeFont("heading", 900) },
  exit: {
    minHeight: 32,
    paddingHorizontal: spacing[3],
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  exitText: { color: colors.white, fontSize: 13, fontFamily: nativeFont("heading", 800) },
});
