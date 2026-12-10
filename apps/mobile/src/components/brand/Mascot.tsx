import { useId } from "react";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Rect, Stop } from "react-native-svg";

/** Poses de MASTER §9. `joy` es «Celebra» en su versión estática. */
export type MascotPose = "wave" | "happy" | "point" | "think" | "joy";

// Premium finish (A + C, `KINDS.prem` in mascota.js): quadratic arms [x1, y1, cx, cy, x2, y2] per side.
const ARMS: Record<MascotPose, [number[], number[]]> = {
  happy: [[30, 78, 14, 86, 18, 102], [90, 78, 106, 86, 102, 102]],
  wave: [[30, 78, 14, 86, 18, 102], [90, 76, 110, 64, 106, 40]],
  point: [[30, 78, 14, 86, 18, 102], [90, 78, 108, 76, 116, 66]],
  joy: [[30, 76, 10, 62, 14, 38], [90, 76, 110, 62, 106, 38]],
  think: [[30, 78, 14, 86, 18, 102], [90, 78, 122, 76, 86, 58]],
};
const arm = ([x1, y1, cx, cy, x2, y2]: number[]) => `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`;

// Fixed character colors (A + C): body #6C93E6 → #2A55C4 → #18378C, navy ink.
const INK = "#0F1B3D";

export interface MascotProps {
  pose?: MascotPose;
  /** Ancho en px. Tamaños: 30–40 hint · 60–80 saludo · 100–130 vacío, celebración, acceso. */
  size?: number;
}

/**
 * La mascota de Helu con el acabado premium de A + C, sin animación. Es decorativa: el lector de
 * pantalla la ignora y el texto de al lado dice lo importante. Una por pantalla, como máximo.
 */
export function Mascot({ pose = "happy", size = 100 }: MascotProps) {
  const u = `helu-${useId().replace(/:/g, "")}`;
  const [left, right] = ARMS[pose];
  // «Pensando» mira arriba y a un lado; «Celebra» cierra los ojos en arcos.
  const eyes = pose === "think" ? "translate(2 -2.4)" : undefined;

  return (
    <Svg
      width={size}
      height={Math.round((size * 140) / 120)}
      viewBox="0 0 120 140"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Defs>
        <LinearGradient id={`${u}b`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#6C93E6" />
          <Stop offset="0.55" stopColor="#2A55C4" />
          <Stop offset="1" stopColor="#18378C" />
        </LinearGradient>
        <LinearGradient id={`${u}r`} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0.62" stopColor="#0B1E5B" stopOpacity={0} />
          <Stop offset="1" stopColor="#0B1E5B" stopOpacity={0.3} />
        </LinearGradient>
        <RadialGradient id={`${u}s`} cx="0.3" cy="0.2" r="0.62">
          <Stop offset="0" stopColor="#fff" stopOpacity={0.3} />
          <Stop offset="1" stopColor="#fff" stopOpacity={0} />
        </RadialGradient>
        <LinearGradient id={`${u}w`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#E9EFFC" />
          <Stop offset="1" stopColor="#C9D6F3" />
        </LinearGradient>
        <LinearGradient id={`${u}a`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#2A55C4" />
          <Stop offset="1" stopColor="#18378C" />
        </LinearGradient>
        <RadialGradient id={`${u}g`}>
          <Stop offset="0" stopColor="#101828" stopOpacity={0.22} />
          <Stop offset="1" stopColor="#101828" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Ellipse cx={60} cy={133} rx={34} ry={6} fill={`url(#${u}g)`} />
      <G>
        <Path d={arm(left)} stroke={`url(#${u}a)`} strokeWidth={8} strokeLinecap="round" fill="none" />
        <Path d={arm(right)} stroke={`url(#${u}a)`} strokeWidth={8} strokeLinecap="round" fill="none" />
        <Rect x={24} y={16} width={72} height={112} rx={36} fill={`url(#${u}b)`} />
        <Rect x={24} y={16} width={72} height={112} rx={36} fill={`url(#${u}r)`} />
        <Rect x={24} y={16} width={72} height={112} rx={36} fill={`url(#${u}s)`} />
        <Rect x={24.5} y={16.5} width={71} height={111} rx={35.5} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={1} />
        <Rect x={38} y={69.5} width={44} height={46} rx={20} fill="#0B1E5B" opacity={0.1} />
        <Rect x={38} y={68} width={44} height={46} rx={20} fill={`url(#${u}w)`} />
        <Ellipse cx={43} cy={28} rx={6.5} ry={3} fill="#fff" opacity={0.26} transform="rotate(-20 43 28)" />
        {pose === "joy" ? (
          <Path d="M45 45.5Q49 41.5 53 45.5M67 45.5Q71 41.5 75 45.5" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        ) : (
          <G transform={eyes}>
            <Ellipse cx={49} cy={44} rx={3.9} ry={4.9} fill={INK} />
            <Ellipse cx={71} cy={44} rx={3.9} ry={4.9} fill={INK} />
            <Circle cx={50.2} cy={42.4} r={1.1} fill="#fff" opacity={0.85} />
            <Circle cx={72.2} cy={42.4} r={1.1} fill="#fff" opacity={0.85} />
          </G>
        )}
        {pose === "joy" ? (
          <Path d="M53.5 55.5Q60 61.5 66.5 55.5" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
        ) : pose === "think" ? (
          <Path d="M55.5 57.5H64.5" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
        ) : (
          <Path d="M55.5 56.5Q60 59.5 64.5 56.5" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
        )}
      </G>
      {pose === "think" ? (
        <G fill="#2A55C4">
          <Circle cx={92} cy={13} r={2.2} />
          <Circle cx={100} cy={8} r={2.8} />
          <Circle cx={109} cy={4} r={3.4} />
        </G>
      ) : null}
    </Svg>
  );
}
