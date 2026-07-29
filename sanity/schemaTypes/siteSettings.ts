import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero Section",
      type: "object",
      fields: [
        defineField({
          name: "badgeText",
          title: "Badge Text",
          type: "string",
        }),
        defineField({
          name: "description",
          title: "Description",
          type: "text",
        }),
        defineField({
          name: "primaryCta",
          title: "Primary CTA",
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "href", title: "Href", type: "string" },
          ],
        }),
        defineField({
          name: "secondaryCta",
          title: "Secondary CTA",
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "href", title: "Href", type: "string" },
          ],
        }),
      ],
    }),
    defineField({
      name: "promoSections",
      title: "Promo Sections",
      description: "Homepage video/image promo blocks, in display order",
      type: "array",
      of: [
        {
          type: "object",
          name: "promoSection",
          fields: [
            {
              name: "subtitle",
              title: "Subtitle",
              type: "string",
            },
            {
              name: "title",
              title: "Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "description",
              title: "Description",
              type: "text",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "ctaText",
              title: "CTA Text",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "ctaHref",
              title: "CTA Href",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "mediaUrl",
              title: "Media URL",
              description: "YouTube/Vimeo/direct video URL, or image URL",
              type: "url",
            },
            {
              name: "mediaType",
              title: "Media Type",
              type: "string",
              options: {
                list: [
                  { title: "Image", value: "image" },
                  { title: "Video", value: "video" },
                ],
              },
              initialValue: "video",
            },
            {
              name: "layout",
              title: "Layout",
              type: "string",
              options: {
                list: [
                  { title: "Default", value: "default" },
                  { title: "Reverse", value: "reverse" },
                  { title: "Centered", value: "centered" },
                ],
              },
              initialValue: "default",
            },
          ],
          preview: {
            select: { title: "title", subtitle: "subtitle" },
          },
        },
      ],
    }),
    defineField({
      name: "storyParagraphs",
      title: "Band Story Paragraphs",
      description: "Rendered in order in the 'Our Story' section on /band",
      type: "array",
      of: [{ type: "text" }],
    }),
    defineField({
      name: "contact",
      title: "Contact Info",
      type: "object",
      fields: [
        { name: "email", title: "Email", type: "string" },
        { name: "phone", title: "Phone", type: "string" },
        { name: "location", title: "Location", type: "string" },
      ],
    }),
    defineField({
      name: "socials",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "platform",
              title: "Platform",
              type: "string",
              options: {
                list: [
                  { title: "Facebook", value: "Facebook" },
                  { title: "Twitter", value: "Twitter" },
                  { title: "Instagram", value: "Instagram" },
                  { title: "YouTube", value: "YouTube" },
                  { title: "TikTok", value: "TikTok" },
                ],
              },
            },
            {
              name: "url",
              title: "URL",
              type: "url",
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});
