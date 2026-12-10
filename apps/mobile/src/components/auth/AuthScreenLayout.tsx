import type { ReactNode } from "react";
import { View, KeyboardAvoidingView, ScrollView, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { spacing, useAppTheme } from "@helu/ui";

interface AuthScreenLayoutProps {
  children: ReactNode;
  /** Barra inferior fija (Bienvenida); va fuera del scroll. */
  bottomBar?: ReactNode;
}

/** Fondo de Acceso (A + C): el fondo liso de la app, sin el tinte de marca de los mockups v2. */
export function AuthScreenLayout({ children, bottomBar }: AuthScreenLayoutProps) {
  const t = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: t.surface.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            gap: spacing[4],
            paddingHorizontal: spacing[4],
            paddingTop: insets.top + spacing[4],
            paddingBottom: bottomBar ? spacing[4] : insets.bottom + spacing[6],
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
        {bottomBar}
      </KeyboardAvoidingView>
    </View>
  );
}
