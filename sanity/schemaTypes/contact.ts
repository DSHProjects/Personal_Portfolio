import { defineType, defineField } from "sanity";

export const contactInfo = defineType({
  name: "contactInfo",
  title: "Contact Info",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
      initialValue: "Contact Me", // default value
    }),
    defineField({
      name: "contacts",
      title: "Contacts",
      type: "array",
      of: [
        defineField({
          name: "contact",
          title: "Contact",
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              options: {
                list: [
                  { title: "Email", value: "Email" },
                  { title: "Phone", value: "Phone" },
                  { title: "Other", value: "Other" },
                ],
              },
            }),
            defineField({
              name: "value",
              title: "Value",
              type: "string",
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "value",
            },
          },
        }),
      ],
    }),
  ],
});
