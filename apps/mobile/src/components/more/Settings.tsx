import { useMemo, useState, type ComponentProps } from "react";
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Monitor, Moon, Sun, Trash2 } from "lucide-react-native";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteMe, getPreference, isApiError, setPreference, useUpdateMotivationPreferencesMutation, useUserProgressQuery } from "@helu/api";
import { useAuthStore, useUiStore } from "@helu/stores";
import { ConfirmModal, IconTile, PasswordField, SegmentedControl, nativeFont, radii, spacing, useAppTheme, type ThemeContextValue, elevation } from "@helu/ui";
import { ScreenHeader } from "../ScreenHeader";
import { MascotHint } from "../brand/MascotHint";
import { notify } from "../../lib/notify";

/**
 * Push types the backend skips when `preferences.notifications[type] === false`
 * (BackendHealthGuard `services/notification.py`). Each toggle covers a reminder and its follow-up.
 */
const NOTIFICATION_TOGGLES: { label: string; types: string[] }[] = [
  { label: "Recordatorios de medicamentos", types: ["MEDICATION", "MEDICATION_FOLLOWUP"] },
  { label: "Recordatorios de citas", types: ["APPOINTMENT", "APPOINTMENT_FOLLOWUP"] },
  { label: "Recordatorios de tareas", types: ["AGENDA_TASK", "AGENDA_TASK_FOLLOWUP"] },
  { label: "Estado de ánimo diario", types: ["CHECKIN"] },
];

type NotificationPrefs = Record<string, boolean>;
const PREF_KEY = "notifications";
const QUERY_KEY = ["preference", PREF_KEY] as const;

/** Missing preference (404) means every type is on, as the backend assumes. */
async function readNotificationPrefs(): Promise<NotificationPrefs> {
  try {
    const { value } = await getPreference(PREF_KEY);
    return value && typeof value === "object" ? (value as NotificationPrefs) : {};
  } catch (err) {
    if (isApiError(err) && err.status === 404) return {};
    throw err;
  }
}

/**
 * Mockup «Configuración» (module 9): «Apariencia» as a segmented control, «Notificaciones» with one
 * toggle per kind of reminder (they are real: the backend reads them before every push) and the
 * hint «Los cambios se guardan al instante.». Toggles save optimistically and roll back on error.
 * «Motivación» (v2.18, RF-93, DU-32): one «Mostrar racha y nivel» toggle and «Celebraciones».
 */
export function Settings() {
  const t = useAppTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);
  const qc = useQueryClient();
  const prefs = useQuery({ queryKey: QUERY_KEY, queryFn: readNotificationPrefs, staleTime: 60_000 });

  const save = useMutation({
    mutationFn: (next: NotificationPrefs) => setPreference(PREF_KEY, next),
    onMutate: async (next) => {
      await qc.cancelQueries({ queryKey: QUERY_KEY });
      const previous = qc.getQueryData<NotificationPrefs>(QUERY_KEY);
      qc.setQueryData(QUERY_KEY, next);
      return { previous };
    },
    onError: (_err, _next, ctx) => {
      qc.setQueryData(QUERY_KEY, ctx?.previous);
      notify({ tone: "error", message: "No se pudo guardar", description: "Revisa tu conexión e intenta de nuevo." });
    },
  });

  const progress = useUserProgressQuery();
  const motivation = useUpdateMotivationPreferencesMutation();
  const setMotivation = (payload: { showProgress?: boolean; celebrationsEnabled?: boolean }) =>
    motivation.mutate(payload, {
      onError: () => notify({ tone: "error", message: "No se pudo guardar", description: "Revisa tu conexión e intenta de nuevo." }),
    });

  const logout = useAuthStore((s) => s.logout);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string>();
  const remove = useMutation({
    mutationFn: deleteMe,
    onSuccess: () => {
      // The account is gone on the server (sessions and push tokens with it): drop everything here.
      qc.clear();
      logout();
      notify({ tone: "success", message: "Tu cuenta se eliminó" });
    },
    onError: (err) => {
      if (isApiError(err) && err.status === 403) setPasswordError("La contraseña no es correcta.");
      else notify({ tone: "error", message: "No se pudo eliminar tu cuenta", description: "Revisa tu conexión e intenta de nuevo." });
    },
  });
  const confirmDelete = () => {
    if (!password) return setPasswordError("Escribe tu contraseña.");
    remove.mutate(password);
  };
  const closeDelete = () => {
    setDeleteOpen(false);
    setPassword("");
    setPasswordError(undefined);
  };

  const current = prefs.data ?? {};
  const isOn = (types: string[]) => types.every((type) => current[type] !== false);
  const toggle = (types: string[], on: boolean) => {
    const next = { ...current };
    for (const type of types) next[type] = on;
    save.mutate(next);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScreenHeader title="Configuración" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.h3} accessibilityRole="header">
            Apariencia
          </Text>
          <SegmentedControl
            options={[
              { value: "light", label: "Claro", icon: <Sun size={16} color={t.text.secondary} /> },
              { value: "dark", label: "Oscuro", icon: <Moon size={16} color={t.text.secondary} /> },
              { value: "system", label: "Sistema", icon: <Monitor size={16} color={t.text.secondary} /> },
            ]}
            value={theme}
            onChange={(v) => setTheme(v as "light" | "dark" | "system")}
            accessibilityLabel="Apariencia"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.h3} accessibilityRole="header">
            Notificaciones
          </Text>
          {NOTIFICATION_TOGGLES.map((item, i) => (
            <View key={item.label}>
              {i > 0 ? <View style={styles.divider} /> : null}
              <View style={styles.toggleRow}>
                <Text style={styles.label}>{item.label}</Text>
                <RowSwitch
                  value={isOn(item.types)}
                  onValueChange={(on) => toggle(item.types, on)}
                  disabled={prefs.isLoading}
                  trackColor={{ true: t.brand.solid, false: t.border.input }}
                  accessibilityLabel={item.label}
                />
              </View>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.h3} accessibilityRole="header">
            Motivación
          </Text>
          <View style={styles.toggleRow}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.label}>Mostrar racha y nivel</Text>
              <Text style={styles.hint}>Puedes ocultarlos si prefieres una vista más simple</Text>
            </View>
            <RowSwitch
              value={progress.data?.showProgress ?? true}
              onValueChange={(on) => setMotivation({ showProgress: on })}
              disabled={!progress.data}
              trackColor={{ true: t.brand.solid, false: t.border.input }}
              accessibilityLabel="Mostrar racha y nivel"
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.toggleRow}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.label}>Celebraciones</Text>
              <Text style={styles.hint}>Animación al completar una misión</Text>
            </View>
            <RowSwitch
              value={progress.data?.celebrationsEnabled ?? true}
              onValueChange={(on) => setMotivation({ celebrationsEnabled: on })}
              disabled={!progress.data}
              trackColor={{ true: t.brand.solid, false: t.border.input }}
              accessibilityLabel="Celebraciones"
            />
          </View>
        </View>

        {/* Mockup «Configuración» · Cuenta. «Mi plan» and «Descargar mis datos» wait for the backend (#169). */}
        <View style={styles.card}>
          <Text style={styles.h3} accessibilityRole="header">
            Cuenta
          </Text>
          <Pressable
            onPress={() => setDeleteOpen(true)}
            style={({ pressed }) => [styles.toggleRow, pressed && { opacity: 0.7 }]}
            accessibilityRole="button"
            accessibilityLabel="Eliminar mi cuenta"
          >
            <IconTile tone="danger" icon={<Trash2 size={18} color={t.status.errorFg} />} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[styles.label, { color: t.status.errorFg }]}>Eliminar mi cuenta</Text>
              <Text style={styles.hint}>Se borran tu cuenta y tus datos</Text>
            </View>
          </Pressable>
        </View>

        <MascotHint pose="happy" text="Los cambios se guardan al instante." />
      </ScrollView>

      {deleteOpen ? (
        <ConfirmModal
          title="¿Eliminar tu cuenta?"
          message="Se borran tus documentos, tu agenda y tus enlaces compartidos. No se puede deshacer. Si tienes un plan activo, se cancela sin nuevos cobros."
          keepLabel="Conservar mi cuenta"
          confirmLabel="Eliminar mi cuenta"
          icon={<Trash2 />}
          loading={remove.isPending}
          onConfirm={confirmDelete}
          onCancel={closeDelete}
        >
          <PasswordField
            mode="login"
            label="Escribe tu contraseña para confirmar"
            value={password}
            onChange={(v) => {
              setPassword(v);
              setPasswordError(undefined);
            }}
            error={passwordError}
            returnKeyType="go"
            onSubmitEditing={confirmDelete}
          />
        </ConfirmModal>
      ) : null}
    </SafeAreaView>
  );
}

/**
 * iOS 26 draws the native switch at the top of the box React Native lays out for it, so in a
 * 44 pt row it sat ~8 pt above the label (#169). A box of the switch's own height, centered by
 * the row, puts it back in line with the text.
 */
function RowSwitch(props: ComponentProps<typeof Switch>) {
  const t = useAppTheme();
  // iOS paints the off track with ios_backgroundColor, not trackColor.false: in dark mode it stayed
  // the system's near-black on the card. border-button keeps ≥3:1 to the card and the thumb (#171, Flujo 31).
  const offTrack = t.mode === "dark" ? t.border.button : undefined;
  return (
    <View style={{ height: 31, justifyContent: "center" }}>
      <Switch
        {...props}
        ios_backgroundColor={offTrack}
        trackColor={offTrack ? { ...props.trackColor, false: offTrack } : props.trackColor}
      />
    </View>
  );
}

function makeStyles(t: ThemeContextValue) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: t.surface.bg },
    content: { padding: spacing[4], paddingTop: spacing[2], gap: spacing[4], paddingBottom: spacing[10] },
    card: {
      backgroundColor: t.surface.bgCard,
      borderColor: elevation.cardBorder,
      borderRadius: radii.card,
      borderWidth: 1,
      boxShadow: elevation.card,
      padding: spacing[4],
      gap: spacing[3],
    },
    h3: { fontSize: 17, fontFamily: nativeFont("heading", 800), color: t.text.primary },
    toggleRow: { flexDirection: "row", alignItems: "center", gap: spacing[3], minHeight: 44 },
    label: { flex: 1, fontSize: 15, fontFamily: nativeFont("body", 500), color: t.text.primary },
    hint: { fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 400), color: t.text.secondary },
    divider: { height: 1, backgroundColor: t.border.default },
  });
}
