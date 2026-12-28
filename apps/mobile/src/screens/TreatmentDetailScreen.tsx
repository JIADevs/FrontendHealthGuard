import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Toast from "react-native-toast-message";
import {
  Activity,
  CalendarDays,
  ChevronRight,
  FileText,
  HeartPulse,
  Pencil,
  Pill,
  Trash2,
} from "lucide-react-native";
import {
  Chip,
  ConfirmModal,
  IconButton,
  IconTile,
  PressableScale,
  SkeletonCard,
  SkeletonGroup,
  elevation,
  nativeFont,
  palette,
  radii,
  spacing,
  useAppTheme,
  appointmentStatusLabel,
} from "@helu/ui";
import type { ThemeContextValue } from "@helu/ui";
import {
  isApiError,
} from "@helu/api";
import {
  useDeleteTreatmentMutation,
  useTreatmentByIdQuery,
} from "@helu/api/hooks";
import { ScreenHeader } from "../components/ScreenHeader";
import { EmptyHero } from "../components/states/EmptyHero";
import { LoadError } from "../components/states/LoadError";
import { HeluMood } from "../components/brand/HeluMood";
import { MOOD_CONFIG, MOOD_ORDER } from "../components/agenda/moodConfig";
import { localizeDosage } from "../components/agenda/medicationFormat";
import type { RootStackParamList } from "../navigation/RootNavigator";


function formatDate(value?: string | null) {
  if (!value) return null;
  const date = value.length > 10 ? new Date(value) : new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" }).replace(".", "");
}

function statusLabel(status: string) {
  if (status === "ACTIVE") return "Activo";
  if (status === "COMPLETED") return "Completado";
  return "Inactivo";
}

export function TreatmentDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute();
  const { id } = route.params as { id: string };
  const t = useAppTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const [showDelete, setShowDelete] = useState(false);

  const query = useTreatmentByIdQuery(id);
  const deleteMut = useDeleteTreatmentMutation();

  function confirmDelete() {
    deleteMut.mutate(id, {
      onSuccess: () => {
        setShowDelete(false);
        Toast.show({ type: "success", text1: "Tratamiento eliminado" });
        navigation.goBack();
      },
      onError: (err) => {
        Toast.show({
          type: "error",
          text1: "No se pudo eliminar",
          text2: isApiError(err) ? err.message : "Intenta de nuevo",
        });
      },
    });
  }

  const header = (
    <ScreenHeader
      title="Tratamiento"
      right={
        query.data ? (
          <View style={styles.headerActions}>
            <IconButton
              icon={<Pencil size={18} strokeWidth={2.2} color={t.text.icon} />}
              accessibilityLabel="Editar tratamiento"
              onPress={() => navigation.navigate("TreatmentForm", { id })}
            />
            <IconButton
              icon={<Trash2 size={18} strokeWidth={2.2} color={t.status.errorFg} />}
              accessibilityLabel="Eliminar tratamiento"
              onPress={() => setShowDelete(true)}
            />
          </View>
        ) : undefined
      }
    />
  );

  if (query.isError && !query.data) {
    return (
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
        {header}
        <LoadError title="No se pudo cargar el tratamiento" onRetry={() => void query.refetch()} retrying={query.isFetching} />
      </SafeAreaView>
    );
  }

  if (query.isLoading || !query.data) {
    return (
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
        {header}
        <SkeletonGroup label="Cargando el tratamiento" style={styles.content}>
          <SkeletonCard />
          <SkeletonCard />
        </SkeletonGroup>
      </SafeAreaView>
    );
  }

  const treatment = query.data;
  const totalRelated =
    treatment.medicationCycles.length +
    treatment.appointments.length +
    treatment.documents.length +
    treatment.dailyCheckins.length +
    treatment.symptoms.length;
  const dates = [
    treatment.startDate ? `Inicio ${formatDate(treatment.startDate)}` : null,
    treatment.endDate ? `Fin ${formatDate(treatment.endDate)}` : treatment.status === "ACTIVE" ? "En curso" : null,
  ].filter(Boolean).join(" · ");

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {header}

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.heroTop}>
            <IconTile size="lg" tone="neutral" icon={<Activity size={24} strokeWidth={2.2} color={t.accent.treatmentFg} />} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.heroTitle} accessibilityRole="header">{treatment.name}</Text>
              {dates ? <Text style={styles.heroSub}>{dates}</Text> : null}
            </View>
            <Chip size="compact" tone={treatment.status === "ACTIVE" ? "brand" : "neutral"} label={statusLabel(treatment.status)} />
          </View>
          {treatment.description ? <Text style={styles.heroDescription}>{treatment.description}</Text> : null}
        </View>

        {totalRelated === 0 ? (
          <EmptyHero
            pose="think"
            title="Todavía no tiene nada asociado"
            description="Asócialo desde un medicamento, una cita o un documento."
          />
        ) : (
          <>
            <RelatedSection title="Medicamentos" empty={treatment.medicationCycles.length === 0}>
              {treatment.medicationCycles.map((cycle) => (
                <RelatedRow
                  key={cycle.id}
                  icon={<Pill size={18} color={t.accent.medFg} />}
                  title={cycle.medicationName}
                  subtitle={[cycle.dosage ? localizeDosage(cycle.dosage) : null, formatDate(cycle.startDate)].filter(Boolean).join(" · ")}
                  onPress={() =>
                    navigation.navigate("CycleDetail", {
                      cycleId: cycle.id,
                      medicationId: cycle.medicationId,
                      medicationName: cycle.medicationName,
                    })
                  }
                />
              ))}
            </RelatedSection>

            <RelatedSection title="Citas y chequeos" empty={treatment.appointments.length === 0}>
              {treatment.appointments.map((appointment) => (
                <RelatedRow
                  key={appointment.id}
                  icon={<CalendarDays size={18} color={t.accent.calFg} />}
                  title={appointment.name || (appointment.type === "EXAM" ? "Examen" : "Cita médica")}
                  subtitle={[formatDate(appointment.date), appointment.status && appointmentStatusLabel(appointment.status)].filter(Boolean).join(" · ")}
                  onPress={() => navigation.navigate("AppointmentDetail", { id: appointment.id })}
                />
              ))}
            </RelatedSection>

            <RelatedSection title="Documentos" empty={treatment.documents.length === 0}>
              {treatment.documents.map((doc) => (
                <RelatedRow
                  key={doc.id}
                  icon={<FileText size={18} color={t.accent.docFg} />}
                  title={doc.title}
                  subtitle={[doc.format, formatDate(doc.documentDate ?? doc.uploadedAt)].filter(Boolean).join(" · ")}
                  onPress={() => navigation.navigate("DocumentDetail", { id: doc.id, title: doc.title, backTitle: "Tratamiento" })}
                />
              ))}
            </RelatedSection>

            <RelatedSection title="Estados de ánimo" empty={treatment.dailyCheckins.length === 0}>
              {treatment.dailyCheckins.map((checkIn) => (
                <RelatedRow
                  key={checkIn.id}
                  icon={<HeluMood mood={MOOD_ORDER.indexOf(checkIn.mood)} height={32} />}
                  title={MOOD_CONFIG[checkIn.mood]?.label ?? checkIn.mood}
                  subtitle={[formatDate(checkIn.recordedAt), checkIn.notes].filter(Boolean).join(" · ")}
                />
              ))}
            </RelatedSection>

            <RelatedSection title="Síntomas" empty={treatment.symptoms.length === 0}>
              {treatment.symptoms.map((symptom) => (
                <RelatedRow
                  key={symptom.id}
                  icon={<HeartPulse size={18} color={t.status.warningFg} />}
                  title={symptom.name}
                  subtitle={[formatDate(symptom.recordedAt), symptom.severity ? `Severidad ${symptom.severity}` : null].filter(Boolean).join(" · ")}
                />
              ))}
            </RelatedSection>
          </>
        )}
      </ScrollView>

      {showDelete && (
        <ConfirmModal
          title="¿Eliminar tratamiento?"
          message="Se quitará de todos los elementos asociados. No se puede deshacer."
          keepLabel="Mantener tratamiento"
          confirmLabel="Eliminar"
          loading={deleteMut.isPending}
          onConfirm={confirmDelete}
          onCancel={() => setShowDelete(false)}
          icon={<Trash2 size={26} color={palette.status.error[700]} strokeWidth={2.25} />}
          iconTone="danger"
        />
      )}
    </SafeAreaView>
  );
}

function RelatedSection({
  title,
  empty,
  children,
}: {
  title: string;
  empty: boolean;
  children: ReactNode;
}) {
  const t = useAppTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  if (empty) return null;
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle} accessibilityRole="header">{title}</Text>
      {children}
    </View>
  );
}

function RelatedRow({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  onPress?: () => void;
}) {
  const t = useAppTheme();
  const styles = useMemo(() => makeStyles(t), [t]);
  const content = (
    <>
      <View style={styles.rowIcon}>{icon}</View>
      <View style={styles.rowBody}>
        <Text style={styles.rowTitle} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text style={styles.rowSubtitle} numberOfLines={2}>{subtitle}</Text> : null}
      </View>
    </>
  );

  if (onPress) {
    return (
      <PressableScale style={styles.relatedRow} onPress={onPress} accessibilityRole="button">
        {content}
        <ChevronRight size={18} strokeWidth={2.4} color={t.text.muted} />
      </PressableScale>
    );
  }

  return <View style={styles.relatedRow}>{content}</View>;
}

function makeStyles(t: ThemeContextValue) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: t.surface.bg },
    headerActions: { flexDirection: "row", gap: spacing[2] },
    scroll: { flex: 1 },
    content: { paddingHorizontal: spacing[4], paddingTop: spacing[1], gap: spacing[3], paddingBottom: spacing[8] },
    card: {
      gap: spacing[3],
      padding: 16,
      backgroundColor: t.surface.bgCard,
      borderRadius: radii.cardTight,
      borderWidth: 1,
      borderColor: elevation.cardBorder,
      boxShadow: elevation.card,
    },
    heroTop: { flexDirection: "row", alignItems: "center", gap: spacing[3] },
    heroTitle: { color: t.text.primary, fontSize: 19, lineHeight: 24, fontFamily: nativeFont("heading", 600) },
    heroSub: { color: t.text.muted, fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 400) },
    heroDescription: { color: t.text.secondary, fontSize: 15, lineHeight: 22, fontFamily: nativeFont("body", 400) },
    sectionTitle: { color: t.text.primary, fontSize: 16, lineHeight: 21, fontFamily: nativeFont("heading", 600) },
    relatedRow: { flexDirection: "row", alignItems: "center", gap: spacing[3], minHeight: 44 },
    rowIcon: {
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: t.surface.muted,
      alignItems: "center",
      justifyContent: "center",
    },
    rowBody: { flex: 1, gap: 2 },
    rowTitle: { color: t.text.primary, fontSize: 15, lineHeight: 20, fontFamily: nativeFont("body", 600) },
    rowSubtitle: { color: t.text.muted, fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 400) },
  });
}
