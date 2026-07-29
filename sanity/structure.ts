import type { StructureResolver } from "sanity/structure";

const SINGLETON_ID = "siteSettings";
const SINGLETON_TYPE = "siteSettings";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site Settings")
        .id(SINGLETON_ID)
        .child(
          S.document().schemaType(SINGLETON_TYPE).documentId(SINGLETON_ID)
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => listItem.getId() !== SINGLETON_TYPE
      ),
    ]);
