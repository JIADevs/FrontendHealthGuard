import { useMemo } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import {
  Button,
  DatePicker,
  FieldLabel,
  SegmentedControl,
  SkeletonCard,
  SkeletonGroup,
  TextField,
  elevation,
  nativeFont,
  radii,
  spacing,
  useAppTheme,
} from "@helu/ui";
import type { ThemeContextValue } from "@helu/ui";
import {
  useTreatmentByIdQuery,
  useTreatmentFormCore,
  type TreatmentStatus,
} from "@helu/api/hooks";
import { ScreenHeader } from "../components/ScreenHeader";
import { LoadError } from "../components/states/LoadError";

const STATUS_OPTIONS: Array<{ value: TreatmentStatus; label: string }> = [
  { value: "ACTIVE", label: "Activo" },
  { value: "COMPLETED", label: "Completado" },
  { value: "INACTIVE", label: "Inactivo" },
];

export function TreatmentFormScreen() {
  const route = useRoute();
  const params = route.params as { id?: string } | undefined;

  if (params?.id) {
    return <EditGate id={params.id} />;
  }
  return <TreatmentFormContent />;
}

function EditGate({ id }: { id: string }) {
  const t = useAppTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const query = useTreatmentByIdQuery(id);

  if (query.isLoading || !query.data) {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenHeader title="Editar tratamiento" />
        {query.isLoading ? (
          <SkeletonGroup label="Cargando el tratamiento" style={styles.content}>
            <SkeletonCard />
          </SkeletonGroup>
        ) : (
          <LoadError title="No se pudo cargar el tratamiento" onRetry={() => void query.refetch()} retrying={query.isFetching} />
        )}
      </SafeAreaView>
    );
  }

  return <TreatmentFormContent initial={query.data} />;
}

function TreatmentFormContent({ initial }: { initial?: any }) {
  const navigation = useNavigation();
  const t = useAppTheme();
  const styles = useMemo(() => makeStyles(t), [t]);

  const form = useTreatmentFormCore({
    initial,
    adapters: {
      onSaveSuccess: () => Toast.show({ type: "success", text1: initial ? "Tratamiento actualizado" : "Tratamiento creado" }),
      afterSave: () => navigation.goBack(),
    },
  });

  // The core reports one message; field rules go under their field (A + C forms), the rest in the box.
  const nameError = form.error === "El nombre es obligatorio." ? form.error : undefined;
  const endError = form.error?.startsWith("La fecha de fin") ? form.error : undefined;
  const boxError = form.error && !nameError && !endError ? form.error : null;

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title={initial ? "Editar tratamiento" : "Nuevo tratamiento"} />

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView style={styles.flex} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.section}>
            <TextField
              label="Nombre"
              value={form.name}
              onChange={(v) => {
                form.setName(v);
                if (nameError) form.clearError();
              }}
              placeholder="Ej: Migraña, Alopecia, Dolor lumbar"
              required
              error={nameError}
            />
            <TextField
              label="Descripción"
              value={form.description}
              onChange={form.setDescription}
              placeholder="Ej: Dolor al subir escaleras"
              multiline
            />
            <View style={styles.field}>
              <FieldLabel t={t} label="Estado" />
              <SegmentedControl
                accessibilityLabel="Estado"
                options={STATUS_OPTIONS}
                value={form.status}
                onChange={(v) => form.setStatus(v as TreatmentStatus)}
              />
            </View>
            <DatePicker label="Inicio" value={form.startDate} onChange={form.setStartDate} />
            {form.startDate ? (
              <TouchableOpacity onPress={() => form.setStartDate("")} accessibilityRole="button" hitSlop={8}>
                <Text style={styles.clearDate}>Quitar fecha de inicio</Text>
              </TouchableOpacity>
            ) : null}
            <DatePicker
              label="Fin"
              value={form.endDate}
              onChange={(v) => {
                form.setEndDate(v);
                if (endError) form.clearError();
              }}
              minDate={form.startDate || undefined}
              error={endError}
            />
            {form.endDate ? (
              <TouchableOpacity onPress={() => form.setEndDate("")} accessibilityRole="button" hitSlop={8}>
                <Text style={styles.clearDate}>Quitar fecha de fin</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          {boxError && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{boxError}</Text>
            </View>
          )}
        </ScrollView>

        <View style={styles.footer}>
          <View style={styles.footerBtn}>
            <Button variant="secondary" onPress={() => navigation.goBack()} fullWidth>
              Cancelar
            </Button>
          </View>
          <View style={styles.footerBtn}>
            <Button onPress={form.handleSave} disabled={form.saving} loading={form.saving} fullWidth>
              {initial ? "Guardar" : "Crear tratamiento"}
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function makeStyles(t: ThemeContextValue) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: t.surface.bg },
    flex: { flex: 1 },
    content: { paddingHorizontal: spacing[4], paddingTop: spacing[1], gap: spacing[3], paddingBottom: spacing[8] },
    section: {
      gap: spacing[4],
      padding: 16,
      backgroundColor: t.surface.bgCard,
      borderRadius: radii.cardTight,
      borderWidth: 1,
      borderColor: elevation.cardBorder,
      boxShadow: elevation.card,
    },
    field: { gap: 6 },
    clearDate: { color: t.brand.fg, fontSize: 14, marginTop: -spacing[2], fontFamily: nativeFont("body", 600) },
    errorBox: { padding: spacing[3], borderRadius: radii.cardTight, backgroundColor: t.status.errorBg },
    errorText: { color: t.status.errorFg, fontSize: 14, lineHeight: 20, fontFamily: nativeFont("body", 500) },
    footer: {
      flexDirection: "row",
      gap: spacing[3],
      padding: spacing[4],
      borderTopWidth: 1,
      borderTopColor: elevation.cardBorder,
      backgroundColor: t.surface.bgCard,
    },
    footerBtn: { flex: 1 },
  });
}
