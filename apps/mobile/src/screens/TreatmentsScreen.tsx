import { useMemo, useState } from "react";
import { View, Text, StyleSheet, FlatList, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Activity, ChevronRight, Plus } from "lucide-react-native";
import {
  Button,
  Chip,
  IconButton,
  IconTile,
  PressableScale,
  SearchField,
  SegmentedControl,
  SkeletonCard,
  SkeletonGroup,
  elevation,
  nativeFont,
  radii,
  spacing,
  useAppTheme,
  useSkeletonVisible,
} from "@helu/ui";
import type { Treatment } from "@helu/api";
import { useTreatmentsQuery } from "@helu/api/hooks";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { ScreenHeader } from "../components/ScreenHeader";
import { EmptyHero } from "../components/states/EmptyHero";
import { LoadError } from "../components/states/LoadError";

type Status = Treatment["status"];

const TABS: { value: Status; label: string }[] = [
  { value: "ACTIVE", label: "Activos" },
  { value: "INACTIVE", label: "Inactivos" },
  { value: "COMPLETED", label: "Completados" },
];

/** «10 oct», or «mar 2024» when it is not this year (mockup `tcard`). */
function shortDate(d: string): string {
  const date = d.length > 10 ? new Date(d) : new Date(`${d}T00:00:00`);
  if (Number.isNaN(date.getTime())) return d;
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date
    .toLocaleDateString("es-CO", sameYear ? { day: "numeric", month: "short" } : { month: "short", year: "numeric" })
    .replace(".", "");
}

/**
 * Tratamientos (A + C, mockup m3 «Tratamientos»): cabecera con volver y «Crear» (nunca un FAB),
 * buscador, estados en un control segmentado y tarjetas neutras. Editar y eliminar viven en el detalle.
 */
export function TreatmentsScreen() {
  const t = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<Status>("ACTIVE");
  const query = useTreatmentsQuery(1, 100);
  const showSkeleton = useSkeletonVisible(query.isLoading);
  const create = () => navigation.navigate("TreatmentForm", undefined);

  const items = query.data?.items;
  const all = items ?? [];
  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (items ?? []).filter((item) => item.status === tab && (!q || `${item.name} ${item.description ?? ""}`.toLowerCase().includes(q)));
  }, [items, search, tab]);

  const header = (
    <ScreenHeader
      title="Tratamientos"
      right={
        <IconButton icon={<Plus size={20} strokeWidth={2.6} color={t.brand.solid} />} accessibilityLabel="Crear tratamiento" onPress={create} />
      }
    />
  );

  if (query.isError && !query.data) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: t.surface.bg }]} edges={["top"]}>
        {header}
        <LoadError title="No se pudieron cargar tus tratamientos" onRetry={() => void query.refetch()} retrying={query.isFetching} />
      </SafeAreaView>
    );
  }

  if (!query.isLoading && all.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: t.surface.bg }]} edges={["top"]}>
        {header}
        <EmptyHero pose="wave" title="Todavía no tienes tratamientos" description="Agrupa medicamentos, citas y documentos de una misma condición.">
          <Button fullWidth icon={<Plus size={17} strokeWidth={2.6} color={t.text.onSolid} />} onPress={create}>
            Crear tratamiento
          </Button>
        </EmptyHero>
      </SafeAreaView>
    );
  }

  const tabLabel = TABS.find((x) => x.value === tab)!.label.toLowerCase();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: t.surface.bg }]} edges={["top"]}>
      {header}
      <View style={styles.controls}>
        <SearchField value={search} onChange={setSearch} placeholder="Buscar tratamiento" />
        <SegmentedControl
          accessibilityLabel="Estado del tratamiento"
          options={TABS}
          value={tab}
          onChange={(v) => setTab(v as Status)}
        />
      </View>
      {showSkeleton ? (
        <SkeletonGroup label="Cargando tus tratamientos" style={styles.list}>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </SkeletonGroup>
      ) : (
        <FlatList
          data={shown}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={query.isRefetching} onRefresh={() => void query.refetch()} tintColor={t.brand.solid} />
          }
          renderItem={({ item }) => (
            <TreatmentCard treatment={item} onPress={() => navigation.navigate("TreatmentDetail", { id: item.id })} />
          )}
          ListEmptyComponent={
            <Text style={[styles.empty, { color: t.text.muted }]}>
              {/* An empty tab says so even while searching: «nothing matches» would suggest there is something (Flujo 22). */}
              {search.trim() && all.some((item) => item.status === tab) ? `Ningún tratamiento coincide con «${search.trim()}».` : `No tienes tratamientos ${tabLabel}.`}
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const plural = (n: number | undefined, one: string, many: string) => (n ? `${n} ${n === 1 ? one : many}` : null);

function TreatmentCard({ treatment, onPress }: { treatment: Treatment; onPress: () => void }) {
  const t = useAppTheme();
  // Mockup «Tratamientos»: gray chips with what is linked, only the ones that are not zero.
  const counts = [
    plural(treatment.medicationsCount, "medicamento", "medicamentos"),
    plural(treatment.documentsCount, "documento", "documentos"),
    plural(treatment.appointmentsCount, "cita", "citas"),
    plural(treatment.checkinsCount, "estado de ánimo", "estados de ánimo"),
  ].filter((c): c is string => c !== null);
  const meta = [treatment.startDate ? `Desde ${shortDate(treatment.startDate)}` : null, treatment.description]
    .filter(Boolean)
    .join(" · ");
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={[treatment.name, meta, ...counts].filter(Boolean).join(", ")}
      style={[styles.card, { backgroundColor: t.surface.bgCard }]}
    >
      <View style={styles.row}>
        <IconTile tone="neutral" icon={<Activity size={20} strokeWidth={2.2} color={t.accent.treatmentFg} />} />
        <View style={styles.copy}>
          <Text style={[styles.title, { color: t.text.primary }]} numberOfLines={1}>
            {treatment.name}
          </Text>
          {meta ? (
            <Text style={[styles.meta, { color: t.text.muted }]} numberOfLines={2}>
              {meta}
            </Text>
          ) : null}
        </View>
        <ChevronRight size={18} strokeWidth={2.4} color={t.text.muted} />
      </View>
      {counts.length ? (
        <View style={styles.chips}>
          {counts.map((c) => (
            <Chip key={c} label={c} tone="neutral" />
          ))}
        </View>
      ) : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  controls: { gap: spacing[3], paddingHorizontal: spacing[4], paddingBottom: spacing[3] },
  list: { gap: spacing[3], paddingHorizontal: spacing[4], paddingBottom: spacing[8] },
  card: {
    gap: spacing[3],
    minHeight: 72,
    padding: 14,
    borderRadius: radii.cardTight,
    borderWidth: 1,
    borderColor: elevation.cardBorder,
    boxShadow: elevation.card,
  },
  row: { flexDirection: "row", alignItems: "center", gap: spacing[3] },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing[2] },
  copy: { flex: 1, gap: 2 },
  title: { fontSize: 16, lineHeight: 21, fontFamily: nativeFont("body", 600) },
  meta: { fontSize: 13, lineHeight: 18, fontFamily: nativeFont("body", 400) },
  empty: { fontSize: 15, lineHeight: 22, textAlign: "center", paddingTop: spacing[6], fontFamily: nativeFont("body", 400) },
});
