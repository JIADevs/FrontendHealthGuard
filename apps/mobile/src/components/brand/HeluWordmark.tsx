import { Text } from "react-native";
import { nativeFont, useAppTheme } from "@helu/ui";

/** Mascot blue (A + C): the logo is the word «Helu» in the character's blue, no box. */
const HELU_BLUE = "#2A55C4";

/** Logo A + C: «Helu» in Inter 600, in the mascot's blue. */
export function HeluWordmark({ size = 26 }: { size?: number }) {
  const t = useAppTheme();
  return (
    <Text
      accessibilityRole="image"
      accessibilityLabel="Helu"
      style={{
        fontSize: size,
        letterSpacing: -0.01 * size,
        fontFamily: nativeFont("body", 600),
        color: t.mode === "dark" ? t.text.primary : HELU_BLUE,
      }}
    >
      Helu
    </Text>
  );
}
