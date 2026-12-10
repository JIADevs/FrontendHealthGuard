import { Text } from "react-native";
import type { Document } from "@helu/api";
import { formatShortDay, nativeFont, useAppTheme } from "@helu/ui";
import { HomeCard } from "./HomeCard";
import { HomeRow } from "./HomeRow";
import { SeeAllLink } from "./SeeAllLink";
import { useManagingSomeone } from "./useManagingSomeone";
import { CATEGORY_META, categoryOf } from "../documents/documentCategories";

/** «28 oct · Orden» (mockup «Documentos recientes»): fecha sin día de la semana y la categoría, como la lista de Documentos. */
function documentMeta(d: Document): string {
  // `uploadedAt` is a UTC timestamp: show the user's local day, not its UTC date.
  const date = formatShortDay(new Date(d.uploadedAt)).split(" ").slice(1).join(" ");
  return [date, CATEGORY_META[categoryOf(d)].label].filter(Boolean).join(" · ");
}

/** «Documentos recientes» (bloque 7). */
export function RecentDocumentsCard({
  documents,
  onOpen,
  onSeeAll,
}: {
  documents: Document[];
  onOpen: (doc: Document) => void;
  onSeeAll: () => void;
}) {
  const other = useManagingSomeone();
  const t = useAppTheme();
  return (
    <HomeCard title="Documentos recientes" right={<SeeAllLink label="Ver todos" onPress={onSeeAll} />}>
      {documents.length === 0 ? (
        <Text style={{ fontSize: 15, lineHeight: 22, fontFamily: nativeFont("body", 400), color: t.text.muted }}>
          {other ? "Aún no tiene documentos." : "Aún no tienes documentos."}
        </Text>
      ) : (
        documents.map((d) => {
          const Icon = CATEGORY_META[categoryOf(d)].icon;
          return (
            <HomeRow
              key={d.id}
              tone="document"
              icon={<Icon size={19} strokeWidth={2.2} color={t.accent.docFg} />}
              title={d.title}
              meta={documentMeta(d)}
              onPress={() => onOpen(d)}
            />
          );
        })
      )}
    </HomeCard>
  );
}
