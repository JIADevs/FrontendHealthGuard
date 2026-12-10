import type { ReactNode } from "react";
import { View, Text } from "react-native";
import { nativeFont, radii, spacing, useAppTheme, elevation } from "@helu/ui";

interface AuthFormCardProps {
  title: string;
  subtitle?: string;
  /** Banner de error del servidor, arriba de los campos (formularios.md §6). */
  banner?: ReactNode;
  children: ReactNode;
}

/** Tarjeta del formulario de acceso (A + C): superficie de tarjeta, padding 20, gap 14. */
export function AuthFormCard({ title, subtitle, banner, children }: AuthFormCardProps) {
  const t = useAppTheme();
  return (
    <View
      style={{
        backgroundColor: t.surface.bgCard,
        borderRadius: radii.card,
        borderWidth: 1,
        boxShadow: elevation.card,
        borderColor: elevation.cardBorder,
        padding: spacing[5],
        gap: 14,
      }}
    >
      <View style={{ gap: 4 }}>
        <Text accessibilityRole="header" style={{ fontSize: 18, lineHeight: 22, letterSpacing: -0.36, fontFamily: nativeFont("body", 600), color: t.text.primary }}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={{ fontSize: 15, lineHeight: 22, fontFamily: nativeFont("body", 400), color: t.text.muted }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {banner}
      {children}
    </View>
  );
}
