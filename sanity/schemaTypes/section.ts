import { defineType, defineField } from "sanity";
import { techLogo } from "./logos";

export const projectSection = defineType({
  name: "projectSection",
  title: "Project Section",
  type: "document",
  fields: [
    defineField({
      name: "header",
      title: "Header",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
  ],
});

export const homeSection = defineType({
  name: "homeSection",
  title: "Home Section",
  type: "document",

  fields: [
    defineField({
      name: "greeting",
      title: "Greeting",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "text",
    }),
    defineField({
      name: "buttons",
      title: "Buttons",
      type: "array",
      validation: (Rule) => Rule.max(2),
      of: [
        {
          type: "object",
          name: "button",
          fields: [
            defineField({
              name: "text",
              title: "Text",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "link",
              title: "Link",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
    }),

    defineField({
      name: "techLogos",
      title: "Tech Logos",
      type: "array",
      of: [{ type: "techLogo" }],
    }),
  ],
});
