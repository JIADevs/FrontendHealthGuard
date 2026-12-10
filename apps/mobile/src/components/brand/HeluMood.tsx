import Svg, { Defs, Ellipse, G, LinearGradient, Path, Rect, Stop, Circle } from "react-native-svg";

/**
 * Helu de cuerpo entero en la escala de ánimo (A + C, mascota.js · heluMoodBody): postura y cara por ánimo
 * (0 = Muy mal … 4 = Excelente) y una banderita del color del ánimo. El valor nunca va solo en el color.
 */
const INK = "#0F1B3D";
export const MOOD_COLORS = ["#D92D20", "#F38744", "#FAC515", "#66C61C", "#079455"];
const ARMS = [
  ["M30 82Q25 98 29 112", "M90 82Q97 96 93 110"],
  ["M30 80Q20 92 24 106", "M90 80Q101 90 98 104"],
  ["M30 78Q14 86 18 102", "M90 78Q106 86 103 100"],
  ["M30 78Q14 86 18 102", "M90 76Q110 64 106 42"],
  ["M30 76Q10 62 14 38", "M90 76Q110 62 106 40"],
];
// [base del asta (la mano), punta del asta, ángulo del banderín en grados: + cae, − sube]
const FLAG: [[number, number], [number, number], number][] = [
  [[93, 110], [114, 58], 74],
  [[98, 104], [117, 50], 44],
  [[103, 100], [120, 44], 14],
  [[106, 42], [106, 6], -6],
  [[106, 40], [106, 2], -14],
];

function Eye({ cx, cy, ry }: { cx: number; cy: number; ry: number }) {
  return (
    <>
      <Ellipse cx={cx} cy={cy} rx={3.9} ry={ry} fill={INK} />
      <Circle cx={cx + 1.2} cy={cy - 1.6} r={1.1} fill="#fff" opacity={0.85} />
    </>
  );
}

function Face({ m }: { m: number }) {
  const st = { stroke: INK, strokeWidth: 2.3, fill: "none", strokeLinecap: "round" as const };
  switch (m) {
    case 0:
      return (<><Path d="M43 37L52 34.5M77 37L68 34.5" {...st} /><Eye cx={49} cy={45} ry={3} /><Eye cx={71} cy={45} ry={3} /><Path d="M54 60Q60 55 66 60" {...st} /></>);
    case 1:
      return (<><Eye cx={49} cy={45} ry={4.6} /><Eye cx={71} cy={45} ry={4.6} /><Path d="M55 59Q60 56 65 59" {...st} /></>);
    case 2:
      return (<><Eye cx={49} cy={44} ry={4.9} /><Eye cx={71} cy={44} ry={4.9} /><Path d="M55.5 57.5H64.5" {...st} /></>);
    case 3:
      return (<><Eye cx={49} cy={44} ry={4.9} /><Eye cx={71} cy={44} ry={4.9} /><Path d="M55.5 56.5Q60 59.5 64.5 56.5" {...st} /></>);
    default:
      return (<><Path d="M45 45.5Q49 41.5 53 45.5M67 45.5Q71 41.5 75 45.5" {...st} /><Path d="M53.5 55.5Q60 61.5 66.5 55.5" {...st} /></>);
  }
}

export function HeluMood({ mood, height = 44 }: { mood: number; height?: number }) {
  const m = Math.max(0, Math.min(4, mood));
  const [[hx, hy], [tx, ty], ang] = FLAG[m];
  const r = (ang * Math.PI) / 180;
  const tipX = tx + 32 * Math.cos(r);
  const tipY = ty + 10 + 32 * Math.sin(r);
  return (
    <Svg width={Math.round((height * 156) / 140)} height={height} viewBox="0 0 156 140" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Defs>
        <LinearGradient id="hm" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#6C93E6" />
          <Stop offset="0.55" stopColor="#2A55C4" />
          <Stop offset="1" stopColor="#18378C" />
        </LinearGradient>
      </Defs>
      <Ellipse cx={60} cy={133} rx={30} ry={5} fill="#101828" opacity={0.12} />
      <G transform={m === 0 ? "rotate(-4 60 128)" : undefined}>
        <Path d={ARMS[m][0]} stroke="#2A55C4" strokeWidth={8} strokeLinecap="round" fill="none" />
        <Rect x={24} y={16} width={72} height={112} rx={36} fill="url(#hm)" />
        <Rect x={38} y={68} width={44} height={46} rx={20} fill="#DCE5F8" />
        <Ellipse cx={43} cy={28} rx={6.5} ry={3} fill="#fff" opacity={0.26} transform="rotate(-20 43 28)" />
        <Face m={m} />
        <Path d={`M${hx} ${hy}L${tx} ${ty}`} stroke="#475467" strokeWidth={3.5} strokeLinecap="round" />
        <Path d={`M${tx} ${ty}L${tipX.toFixed(2)} ${tipY.toFixed(2)}L${tx} ${ty + 20}Z`} fill={MOOD_COLORS[m]} stroke="#101828" strokeOpacity={0.18} strokeWidth={1} strokeLinejoin="round" />
        <Path d={ARMS[m][1]} stroke="#2A55C4" strokeWidth={8} strokeLinecap="round" fill="none" />
      </G>
    </Svg>
  );
}
