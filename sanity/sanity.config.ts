import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

const SINGLETON_TYPE = "siteSettings";

export default defineConfig({
  name: "default",
  title: "INFLOW Band",

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",

  plugins: [structureTool({ structure }), visionTool()],

  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter((template) => template.schemaType !== SINGLETON_TYPE),
  },

  document: {
    actions: (input, context) =>
      context.schemaType === SINGLETON_TYPE
        ? input.filter(
            (action) => !["delete", "duplicate"].includes(action.action ?? "")
          )
        : input,
  },
});
