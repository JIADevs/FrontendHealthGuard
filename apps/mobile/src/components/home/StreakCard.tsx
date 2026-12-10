import { useEffect, useRef } from "react";
import { View, Text } from "react-native";
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { Check, CheckCircle2, Heart } from "lucide-react-native";
import { Button, IconTile, motion, motionEasing, nativeFont, radii, spacing, useAppTheme, elevation } from "@helu/ui";
import { StreakHeart } from "./StreakHeart";
import { useManagingSomeone } from "./useManagingSomeone";

export interface StreakDay {
  key: string;
  initial: string;
  done: boolean;
  isToday: boolean;
}

interface StreakCardProps {
  current: number;
  longest: number;
  week: StreakDay[];
  doneToday: boolean;
  /** El servidor ya sumó el día de hoy a la racha (hasta entonces no se promete el número de mañana). */
  confirmedToday: boolean;
  onCheckIn: () => void;
  /** Cambia cuando el servidor confirmó un check-in de esta sesión: dispara la celebración. */
  celebrateKey: number;
  /** «Mostrar racha y nivel» (RF-93, DU-32). Apagado, queda «Check-in de hoy» con su botón, sin conteo. */
  showProgress?: boolean;
}

/**
 * Tarjeta de racha (inicio-agenda.md · bloque 3, mockup «Inicio» / «Racha sumada»).
 * Su botón de check-in es secundario: «Tomar» es la única acción primaria de Inicio.
 * Al sumar el día, el corazón late una vez y el número rebota (A + C «Racha diaria»).
 * Con movimiento reducido no se mueve nada.
 */
export function StreakCard(props: StreakCardProps) {
  if (props.showProgress === false) return <CheckInCard doneToday={props.doneToday} onCheckIn={props.onCheckIn} />;
  return <StreakCardFull {...props} />;
}

function StreakCardFull({ current, longest, week, doneToday, confirmedToday, onCheckIn, celebrateKey }: StreakCardProps) {
  const other = useManagingSomeone();
  const t = useAppTheme();
  const reduced = useReducedMotion();
  const heart = useSharedValue(1);
  const number = useSharedValue(1);
  const first = useRef(true);

  // A + C «Racha diaria»: the heart beats once and the number bounces; no ring or particles (those are milestones).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced || celebrateKey === 0) return;
    heart.value = withSequence(
      withTiming(1.22, { duration: 140, easing: motionEasing.out }),
      withTiming(1, { duration: 220, easing: motionEasing.standard }),
    );
    number.value = withSequence(withTiming(1.12, { duration: 120, easing: motionEasing.spring }), withTiming(1, { duration: 130 }));
  }, [celebrateKey, reduced, heart, number]);

  const heartStyle = useAnimatedStyle(() => ({ transform: [{ scale: heart.value }] }));
  const numberStyle = useAnimatedStyle(() => ({ transform: [{ scale: number.value }] }));

  return (
    <View style={cardStyle(t)}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[4] }}>
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 18,
            backgroundColor: t.surface.bgCard,
            borderWidth: 1.5,
            borderColor: t.border.default,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Animated.View style={heartStyle}>
            <StreakHeart size={37} />
          </Animated.View>
        </View>
        {/* Con 0 días el texto invita a empezar, nunca marca lo que falta (MASTER §8, copy en positivo). */}
        <View
          style={{ flex: 1 }}
          accessible
          accessibilityLabel={current === 0 ? (other ? "Empieza hoy su racha" : "Empieza hoy tu racha") : `${current} ${current === 1 ? "día" : "días"} de racha ${other ? "cuidándose" : "cuidándote"}`}
        >
          <Animated.Text
            style={[
              { alignSelf: "flex-start", fontSize: 32, lineHeight: 35, letterSpacing: -0.8, fontFamily: nativeFont("display", 600), color: t.text.primary, fontVariant: ["tabular-nums"] },
              numberStyle,
            ]}
          >
            {current === 0 ? "Empieza hoy" : `${current} ${current === 1 ? "día" : "días"}`}
          </Animated.Text>
          <Text style={{ fontSize: 15, lineHeight: 22, fontFamily: nativeFont("body", 400), color: t.text.muted }}>
            {current > 0
              ? other ? "de racha cuidándose" : "de racha cuidándote"
              : doneToday
                ? other ? "Ya nos contó cómo está hoy" : "Ya nos contaste cómo estás hoy"
                : other ? "Cuéntanos cómo está para sumar el primer día" : "Cuéntanos cómo estás para sumar el primer día"}
          </Text>
        </View>
        {longest > 0 ? (
          <View
            style={{
              paddingHorizontal: 9,
              paddingVertical: 5,
              borderRadius: 999,
              backgroundColor: t.surface.bgCard,
              borderWidth: 1,
              borderColor: t.border.default,
            }}
          >
            <Text style={{ fontSize: 13, fontFamily: nativeFont("body", 600), color: t.text.muted, fontVariant: ["tabular-nums"] }}>Récord {longest}</Text>
          </View>
        ) : null}
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-between" }} accessibilityLabel="Estados de ánimo de esta semana">
        {week.map((day) => (
          <View key={day.key} style={{ alignItems: "center", gap: 6 }}>
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 17,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: t.surface.bgCard,
                borderWidth: day.done ? 0 : day.isToday ? 2.5 : 1.5,
                borderColor: day.isToday ? t.brand.solid : t.border.default,
              }}
            >
              {day.done ? (
                // El día hecho se llena con fundido (verde con ✓: no solo color).
                <Animated.View
                  entering={reduced ? undefined : FadeIn.duration(motion.fast)}
                  style={{
                    position: "absolute",
                    width: 34,
                    height: 34,
                    borderRadius: 17,
                    backgroundColor: t.status.successSolid,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Check size={16} strokeWidth={3} color={t.text.onSolid} />
                </Animated.View>
              ) : null}
            </View>
            <Text style={{ fontSize: 13, fontFamily: nativeFont("body", 600), color: day.isToday ? t.brand.solid : t.text.muted }}>
              {day.initial}
            </Text>
          </View>
        ))}
      </View>

      {doneToday ? (
        <DoneNote text={confirmedToday ? `Gracias por contarnos. Mañana sumas el día ${current + 1}.` : "Gracias por contarnos."} />
      ) : (
        <CheckInButton onPress={onCheckIn} />
      )}
      {/* v2.24 (Motivación DU-5): sin «pausas»; el código no las tiene. */}
      <Text style={{ textAlign: "center", fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 400), color: t.text.muted }}>
        {other ? "Cada día que nos cuenta cómo está suma a su racha." : "Cada día que nos cuentas cómo estás suma a tu racha."}
      </Text>
    </View>
  );
}

function cardStyle(t: ReturnType<typeof useAppTheme>) {
  return {
    borderRadius: radii.card,
    borderWidth: 1,
    boxShadow: elevation.card,
    borderColor: elevation.cardBorder,
    backgroundColor: t.surface.bgCard,
    padding: spacing[4],
    gap: spacing[4],
  } as const;
}

function CheckInButton({ onPress }: { onPress: () => void }) {
  const t = useAppTheme();
  return (
    <Button variant="secondary" fullWidth icon={<Heart size={17} strokeWidth={2.4} color={t.text.label} />} onPress={onPress}>
      Cuéntanos cómo estás
    </Button>
  );
}

function DoneNote({ text }: { text: string }) {
  const t = useAppTheme();
  const reduced = useReducedMotion();
  return (
    <Animated.View
      entering={reduced ? undefined : FadeIn.duration(motion.fast)}
      accessibilityRole="text"
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 14,
        backgroundColor: t.status.successBg,
      }}
    >
      <CheckCircle2 size={18} color={t.status.successFg} />
      <Text style={{ flex: 1, fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 600), color: t.status.successFg }}>{text}</Text>
    </Animated.View>
  );
}

/**
 * «Mostrar racha y nivel» apagado (MASTER §8 v2.18): la tarjeta queda como «Check-in de hoy» con su
 * botón, sin corazón, semana ni número. El check-in sigue sumando por detrás (Motivación §2).
 */
function CheckInCard({ doneToday, onCheckIn }: { doneToday: boolean; onCheckIn: () => void }) {
  const other = useManagingSomeone();
  const t = useAppTheme();
  return (
    <View style={cardStyle(t)}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[3] }}>
        <IconTile tone="brand" icon={<Heart size={20} strokeWidth={2.4} color={t.brand.solid} />} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontSize: 16, lineHeight: 20, letterSpacing: -0.16, fontFamily: nativeFont("body", 600), color: t.text.primary }} accessibilityRole="header">
            Estado de ánimo
          </Text>
          <Text style={{ fontSize: 15, lineHeight: 22, fontFamily: nativeFont("body", 400), color: t.text.muted }}>
            {other ? "Registra cómo se siente hoy." : "Cuéntanos cómo te sientes hoy."}
          </Text>
        </View>
      </View>
      {doneToday ? <DoneNote text="Gracias por contarnos." /> : <CheckInButton onPress={onCheckIn} />}
    </View>
  );
}
