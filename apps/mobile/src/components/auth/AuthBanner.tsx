import { View, Text } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { AlertCircle } from "lucide-react-native";
import { motion, nativeFont, useAppTheme } from "@helu/ui";

export interface AuthBannerProps {
  title: string;
  message: string;
}

/**
 * Aviso de error del formulario (A + C `errBox`): «!» rojo, título rojo y cuerpo gris oscuro, sin
 * acción adentro (el botón principal pasa a «Reintentar»). Entra con fundido de 150 ms y se anuncia.
 */
export function AuthBanner({ title, message }: AuthBannerProps) {
  const t = useAppTheme();
  return (
    <Animated.View
      entering={FadeIn.duration(motion.fast)}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      style={{
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 14,
        backgroundColor: t.status.errorBg,
      }}
    >
      <AlertCircle size={20} strokeWidth={2.2} color={t.status.dangerSolid} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontSize: 15, lineHeight: 20, fontFamily: nativeFont("body", 600), color: t.status.errorFg }}>{title}</Text>
        <Text style={{ fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 400), color: t.text.icon }}>{message}</Text>
      </View>
    </Animated.View>
  );
}
