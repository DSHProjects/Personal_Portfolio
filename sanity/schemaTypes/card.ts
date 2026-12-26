import { defineType } from "sanity";

export const projectCardSchema = defineType({
  name: "projectCard",
  title: "Project Card",
  type: "document",
  fields: [
    {
      name: "badge",
      title: "Badge",
      type: "string",
      description: "Short label like 'Web App' or 'Mobile App'",
    },
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "description",
      title: "Description",
      type: "text",
    },
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      description: "Tech stack tags, e.g., React, TypeScript",
    },
    {
      name: "buttonText",
      title: "Button Text",
      type: "string",
      description: "Text for the card button, e.g., 'View More'",
    },
    {
      name: "href",
      title: "Button Link",
      type: "url",
      description: "URL the project card button should open",
      validation: (Rule) => Rule.uri({
        scheme: ["http", "https"],
      }),
    },
    {
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      description: "Upload image for the project; stored in Sanity",
    },
  ],
});