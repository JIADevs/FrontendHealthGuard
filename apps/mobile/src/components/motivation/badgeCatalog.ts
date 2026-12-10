import { Activity, CalendarCheck, FileCheck2, Flame, Medal as MedalIcon, Route, Trophy, type LucideIcon } from "lucide-react-native";
import type { ThemeContextValue } from "@helu/ui";

/**
 * Copy and look of the 8 badges (Motivación PRD §5, mockup m6 «Perfil»). The backend only says
 * which `code` is earned; names and criteria are product copy (es-CO, tuteo) and live here.
 */
export interface BadgeCopy {
  label: string;
  /** «Se gana cuando…», for the accessibility label and the celebration card. */
  earnedText: string;
  /** Third person, for a manager (DA-13). */
  earnedTextOther: string;
  icon: LucideIcon;
  /** Fill of the medal. */
  colors: (t: ThemeContextValue) => { bg: string; fg?: string };
}

// A + C (premium.css): the level medal is muted gray with a slate icon, the streak one near-black (#169).
const level = (t: ThemeContextValue) => ({ bg: t.surface.muted, fg: t.text.onMuted });
const brand = (t: ThemeContextValue) => ({ bg: t.brand.focus });
const streak = (t: ThemeContextValue) => ({ bg: t.mode === "dark" ? t.motivation.streak : t.text.primary });
const success = (t: ThemeContextValue) => ({ bg: t.status.successGraphic });

export const BADGE_CATALOG: Record<string, BadgeCopy> = {
  first_mission: {
    label: "Primera misión",
    earnedText: "Completaste tu primera misión en Helu.",
    earnedTextOther: "Completó su primera misión en Helu.",
    icon: Trophy,
    colors: level,
  },
  step_by_step: {
    label: "Paso a paso",
    earnedText: "Completaste 10 pasos de tus misiones.",
    earnedTextOther: "Completó 10 pasos de sus misiones.",
    icon: Route,
    colors: brand,
  },
  five_missions: {
    label: "Cinco misiones",
    earnedText: "Completaste 5 misiones.",
    earnedTextOther: "Completó 5 misiones.",
    icon: MedalIcon,
    colors: level,
  },
  therapy_complete: {
    label: "Terapia completa",
    earnedText: "Terminaste una misión de terapia.",
    earnedTextOther: "Terminó una misión de terapia.",
    icon: Activity,
    colors: brand,
  },
  streak_7: {
    label: "Racha de 7",
    earnedText: "Nos contaste cómo estás 7 días seguidos.",
    earnedTextOther: "Nos contó cómo está 7 días seguidos.",
    icon: Flame,
    colors: streak,
  },
  streak_30: {
    label: "Racha de 30",
    earnedText: "Nos contaste cómo estás 30 días seguidos.",
    earnedTextOther: "Nos contó cómo está 30 días seguidos.",
    icon: Flame,
    colors: streak,
  },
  week_on_track: {
    label: "Semana al día",
    earnedText: "Registraste todas tus tomas 7 días seguidos.",
    earnedTextOther: "Registró todas sus tomas 7 días seguidos.",
    icon: CalendarCheck,
    colors: success,
  },
  documents_ready: {
    label: "Documentos listos",
    earnedText: "Compartiste documentos con tu médico por primera vez.",
    earnedTextOther: "Compartió documentos con su médico por primera vez.",
    icon: FileCheck2,
    colors: brand,
  },
};

export function badgeCopy(code: string): BadgeCopy | undefined {
  return BADGE_CATALOG[code];
}
