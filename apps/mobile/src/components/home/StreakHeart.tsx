import Svg, { Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Stop } from "react-native-svg";

const HEART =
  "M0 20.5C-2.2 19-22 7.5-22-6C-22-14-16-19.5-9.5-19.5C-5.2-19.5-1.8-17.2 0-13.8C1.8-17.2 5.2-19.5 9.5-19.5C16-19.5 22-14 22-6C22 7.5 2.2 19 0 20.5Z";

// Same ECG trace as the A + C page (mascota.js · KINDS.heart.init), computed once.
const qrs = (u: number) =>
  u < -0.45 || u > 1.2 ? 0
  : u < -0.2 ? (2 * (u + 0.45)) / 0.25
  : u < 0 ? 2 - (12 * (u + 0.2)) / 0.2
  : u < 0.25 ? -10 + (14 * u) / 0.25
  : u < 0.45 ? 4 - (4 * (u - 0.25)) / 0.2
  : u < 0.8 ? 0
  : -2 * Math.sin(((u - 0.8) / 0.4) * Math.PI);
const ECG = (() => {
  const xs: number[] = [];
  for (let x = -13; x <= 13.01; x += 0.5) xs.push(x);
  xs.push(-1.05, 0, 0.84);
  xs.sort((a, b) => a - b);
  return xs
    .map((x, i) => `${i ? "L" : "M"}${x.toFixed(2)} ${(Math.max(-10, Math.min(6, 0.82 * qrs(x / 4.2))) - 1.5).toFixed(2)}`)
    .join("");
})();

/**
 * Corazón de la racha (A + C, versión premium con el volumen de Helu: #6C93E6 → #2A55C4 → #18378C) con la línea
 * de electrocardiograma. Reemplaza a la llama en el mismo lugar y tamaño. Estático: el latido lo anima quien lo usa.
 */
export function StreakHeart({ size = 20 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Defs>
        <LinearGradient id="shf" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#6C93E6" />
          <Stop offset="0.55" stopColor="#2A55C4" />
          <Stop offset="1" stopColor="#18378C" />
        </LinearGradient>
        <LinearGradient id="shr" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0.62" stopColor="#0B1E5B" stopOpacity="0" />
          <Stop offset="1" stopColor="#0B1E5B" stopOpacity="0.3" />
        </LinearGradient>
        <RadialGradient id="shg" cx="0.3" cy="0.2" r="0.62">
          <Stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <Stop offset="1" stopColor="#fff" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="shs">
          <Stop offset="0" stopColor="#101828" stopOpacity="0.22" />
          <Stop offset="1" stopColor="#101828" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Ellipse cx="32" cy="59.5" rx="16" ry="3" fill="url(#shs)" />
      <G transform="translate(32 30) scale(1.2)">
        <Path d={HEART} fill="url(#shf)" />
        <Path d={HEART} fill="url(#shr)" />
        <Path d={HEART} fill="url(#shg)" />
        <Path d={HEART} fill="none" stroke="#fff" strokeOpacity={0.18} strokeWidth={1} transform="scale(0.94)" />
        <Path d={ECG} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      </G>
    </Svg>
  );
}
