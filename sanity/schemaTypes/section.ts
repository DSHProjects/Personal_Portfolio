import { defineType } from "sanity";

export const projectSection = defineType({
  name: "projectSection",       // internal name for Sanity
  title: "Project Section",     // human-readable name in Studio
  type: "document",             // this is a top-level document
  fields: [
    {
      name: "header",
      title: "Header",
      type: "string",
      description: "The main title for the projects section",
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      description: "A short description under the header",
    },
  ],
});