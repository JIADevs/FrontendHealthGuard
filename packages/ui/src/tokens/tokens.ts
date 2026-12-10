/**
 * Design tokens compartidos entre web y mobile.
 * Fuente de verdad única para colores, tipografía, espaciado y radios.
 */

import { semanticLight } from './semantic';

// ─── Colores ────────────────────────────────────────────────────────────────

export const colors = {
  // Azul primario (usado en web como --primary-*)
  primary: {
    50:  '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },

  // Escala de grises neutros (--gray-*)
  gray: {
    50:  '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },

  // Escala slate (usada ampliamente en mobile)
  slate: {
    50:  '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },

  // Sky (color primario de acciones en mobile)
  sky: {
    50:  '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },

  // Teal (mochilas en v2)
  teal: {
    50:  '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
  },

  // Amber
  amber: {
    50:  '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
  },

  // Yellow
  yellow: {
    50:  '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    500: '#eab308',
    600: '#ca8a04',
    700: '#a16207',
  },

  // Green (extended — success no cubre todos los tonos)
  green: {
    50:  '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
  },

  // Pink
  pink: {
    50:  '#fdf2f8',
    100: '#fce7f3',
    200: '#fbcfe8',
    300: '#f9a8d4',
    400: '#f472b6',
    500: '#ec4899',
    600: '#db2777',
    700: '#be185d',
  },

  // Orange
  orange: {
    50:  '#fff7ed',
    100: '#ffedd5',
    200: '#fed7aa',
    300: '#fdba74',
    400: '#fb923c',
    500: '#f97316',
    600: '#ea580c',
    700: '#c2410c',
    800: '#9a3412',
  },

  // Violeta (IA, tratamientos)
  violet: {
    50:  '#f5f3ff',
    100: '#ede9fe',
    200: '#ddd6fe',
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
  },

  // Emerald (bienestar y check-ins)
  emerald: {
    50:  '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
  },

  // Semánticos de estado
  success: {
    50:  '#f0fdf4',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d', // v2 texto de éxito (≥ 4,5:1)
  },
  warning: {
    50:  '#fffbeb',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309', // v2 texto de advertencia (≥ 4,5:1)
  },
  error: {
    50:  '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
  },

  // Base
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
} as const;

// ─── Tokens semánticos (superficie / texto / borde) ─────────────────────────

export const surface = {
  bg:             semanticLight['bg'], // Fondo de pantalla (v2)
  bgCard:         colors.white,       // Fondo de tarjeta
  bgSidebar:      colors.slate[900],  // Sidebar web
  bgSidebarHover: colors.slate[800],
} as const;

export const text = {
  primary:   colors.slate[900], // v2 text.primary
  secondary: colors.gray[500],  // v2 text.secondary (4,5:1 sobre --bg)
  sidebar:   colors.slate[200],
  muted:     colors.slate[500], // v2 text.muted (antes gray-400, 2,54:1)
} as const;

export const border = {
  default: colors.slate[200], // v2 border
  light:   colors.slate[100],
  medium:  colors.slate[200],
} as const;

// ─── Radios ─────────────────────────────────────────────────────────────────

export const radii = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  full: 9999,
  /** v3 (MASTER §6): campos */
  input: 12,
  /** v3: botón (el chico usa `md`) */
  button: 14,
  /** v3: tarjeta */
  card:  20,
  /** v3: tarjeta compacta */
  cardTight: 18,
  /** v3: modal web */
  modal: 20,
  /** v3: hoja inferior (esquinas superiores) */
  sheet: 24,
  /** v3: selector */
  selector: 10,
} as const

// ─── Espaciado ───────────────────────────────────────────────────────────────

export const spacing = {
  1:  4,
  2:  8,
  3:  12,
  4:  16,
  5:  20,
  6:  24,
  8:  32,
  10: 40,
  12: 48,
} as const;

// ─── Tipografía ──────────────────────────────────────────────────────────────

export const fontSize = {
  xs:   11,
  sm:   13,
  base: 15,
  md:   16,
  lg:   18,
  xl:   20,
  '2xl': 22,
  '3xl': 24,
  '4xl': 28,
} as const;

export const fontWeight = {
  normal:    '400' as const,
  medium:    '500' as const,
  semibold:  '600' as const,
  bold:      '700' as const,
  extrabold: '800' as const,
  black:     '900' as const,
} as const;

/**
 * v3 (MASTER §5): una sola familia, Inter. `display` es Inter Display (opsz 32) en web;
 * `heading` queda como alias de Inter para el código que todavía lo pide.
 */
export const fontFamily = {
  inherit: 'inherit',
  sans:    'var(--font-inter), Inter, system-ui, sans-serif',
  body:    'var(--font-inter), Inter, system-ui, sans-serif',
  heading: 'var(--font-inter), Inter, system-ui, sans-serif',
  display: 'var(--font-inter), Inter, system-ui, sans-serif',
  mono:    'JetBrains Mono, Menlo, monospace',
} as const;

/**
 * React Native no acepta fallbacks CSS ni elige el archivo por `fontWeight` en Android:
 * cada peso cargado con expo-font es una familia distinta (apps/mobile/App.tsx).
 * v3: sin 700; `heading` y `display` son Inter 600.
 * shortcut: `display` usa Inter 600 sin el tamaño óptico de Inter Display (no hay archivo en
 * @expo-google-fonts/inter); agregar InterDisplay-SemiBold como asset si se quiere el corte exacto.
 */
export const nativeFontFamily = {
  sans: 'Inter_400Regular',
  mono: 'JetBrainsMono',
  body: {
    400: 'Inter_400Regular',
    500: 'Inter_500Medium',
    600: 'Inter_600SemiBold',
  },
  heading: {
    600: 'Inter_600SemiBold',
  },
  display: {
    600: 'Inter_600SemiBold',
  },
} as const;

export type NativeFontRole = 'body' | 'heading' | 'display';

/** Familia nativa para un rol y un peso: toma el peso cargado más cercano. */
export function nativeFont(role: NativeFontRole, weight: number | string = 400): string {
  const families: Record<number, string> = nativeFontFamily[role];
  const target = Number(weight) || 400;
  const loaded = Object.keys(families).map(Number);
  const closest = loaded.reduce((best, w) =>
    Math.abs(w - target) < Math.abs(best - target) ? w : best,
  );
  return families[closest];
}

// ─── Movimiento (movimiento-interacciones.md §2) ─────────────────────────────

/** Duraciones en ms y curvas como puntos de control de `cubic-bezier`. */
export const motion = {
  instant: 100,
  fast: 150,
  /** ✓ dibujado */
  check: 180,
  /** Interruptor, error de red */
  control: 200,
  base: 250,
  /** Entrar a un detalle */
  detail: 280,
  /** Aviso */
  toast: 300,
  slow: 350,
  /** Hoja inferior */
  sheet: 380,
  /** Anillos y barras */
  ring: 600,
  /** Salida de la hoja (DS_MOTION «Arrastrar una hoja»: 220 ms al cerrar) */
  exit: 220,
  emphasis: 700,
  /** Misión completada (Helu salta y el ✓) */
  celebration: 800,
  /** Resaltado de «esto es nuevo» */
  highlight: 1200,
  /** Escalonado entre grupos de una lista */
  stagger: 90,
  /** Pulso único del esqueleto */
  shimmer: 1600,
  /** El esqueleto aparece solo si la espera pasa de esto y dura al menos `skeletonMin` */
  skeletonDelay: 200,
  skeletonMin: 400,
  /** Escalas al presionar */
  pressScale: 0.97,
  cardPressScale: 0.98,
  iconPressScale: 0.94,
  easeOut: [0.2, 0, 0, 1] as const,
  easeIn: [0.4, 0, 1, 1] as const,
  easeStandard: [0.2, 0, 0, 1] as const,
  /** v3: sin rebotes; queda como alias de la curva de la hoja */
  easeSpring: [0.18, 0.9, 0.25, 1] as const,
  easeSheet: [0.18, 0.9, 0.25, 1] as const,
  /** Resorte nativo de hojas y gestos: amortiguado, sin rebote */
  sheetSpring: { damping: 26, stiffness: 260, mass: 1, overshootClamping: true },
} as const

// ─── Overlays ────────────────────────────────────────────────────────────────

export const overlay = {
  dark:    'rgba(0, 0, 0, 0.3)',
  darker:  'rgba(0, 0, 0, 0.5)',
  light:   'rgba(255, 255, 255, 0.2)',
} as const;

// ─── Backgrounds oscuros para toasts (dark surface) ──────────────────────────

export const toastBg = {
  success: '#052e16',
  error:   '#2d0a0a',
  warning: '#1c1100',
  info:    '#0c1a2e',
} as const;

// ─── Sombras (para React Native) ────────────────────────────────────────────

export const shadows = {
  sm: {
    shadowColor:   colors.black,
    shadowOffset:  { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius:  2,
    elevation:     1,
  },
  md: {
    shadowColor:   colors.black,
    shadowOffset:  { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius:  8,
    elevation:     2,
  },
  lg: {
    shadowColor:   colors.black,
    shadowOffset:  { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius:  16,
    elevation:     4,
  },
} as const;

/** v3 (MASTER §6): elevación A + C como `boxShadow` (RN ≥ 0.76 y CSS aceptan la misma cadena). */
export const elevation = {
  /** Tarjeta: va con borde 1 px `cardBorder` */
  card: '0 1px 2px rgba(16, 24, 40, 0.04), 0 12px 32px -22px rgba(16, 24, 40, 0.22)',
  cardBorder: 'rgba(16, 24, 40, 0.06)',
  /** Barra de acción fija */
  actionBar: '0 -1px 0 #E4E7EC, 0 -16px 40px -24px rgba(16, 24, 40, 0.25)',
  /** Aviso (toast) */
  toast: '0 10px 30px -12px rgba(16, 24, 40, 0.3)',
  /** FAB: la única sombra con color */
  fab: '0 10px 24px -10px rgba(29, 78, 216, 0.6)',
} as const

// ─── Tema completo (export agrupado) ─────────────────────────────────────────

export const theme = {
  colors,
  surface,
  text,
  border,
  radii,
  spacing,
  fontSize,
  fontWeight,
  fontFamily,
  shadows,
} as const;

export type Theme = typeof theme;

// ─── Paleta Semántica (3 niveles) ────────────────────────────────────────────
// Los componentes deben usar `palette.*` en lugar de `colors.*` directamente.
// Cambiar el color de marca = cambiar 1 línea (brand: colors.sky → colors.violet)

export const palette = {
  /** Nivel 1 — Brand Identity (CTAs, sidebar, links, focus rings) */
  brand: colors.primary,

  /** Nivel 2 — Estados Semánticos (significado funcional fijo) */
  status: {
    success: colors.success,
    warning: colors.warning,
    error:   colors.error,
    info:    colors.sky,
  },

  /**
   * Nivel 3 — Acentos por Feature (diferenciación visual). v2, MASTER §4.3:
   * documentos en sky (el verde es solo «completado»), mochilas en teal (el naranja es la racha),
   * notificaciones en el color de marca y check-ins en `wellbeing` (emerald).
   */
  accent: {
    ai:           colors.violet,
    medication:   colors.amber,
    notification: colors.primary,
    document:     colors.sky,
    calendar:     colors.pink,
    backpack:     colors.teal,
    wellbeing:    colors.emerald,
    mission:      colors.primary,
    treatment:    colors.violet,
  },

  /** Motivación (MASTER §4.4): racha, nivel e insignias, progreso */
  motivation: {
    streak:   colors.orange,
    level:    colors.amber,
    progress: colors.green,
  },

  /** Neutros */
  neutral: colors.gray,
  surface: colors.slate,
} as const;

export type Palette = typeof palette;
