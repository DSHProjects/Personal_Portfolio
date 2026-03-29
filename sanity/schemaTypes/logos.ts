import { defineType, defineField } from "sanity";

export const techLogo = defineType({
  name: "techLogo",
  title: "Tech Logo",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Technology Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "image",
      options: {
        accept: ".svg,.png,.jpg,.jpeg",
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
});
