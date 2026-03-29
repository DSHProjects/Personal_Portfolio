import { client } from "./sanity";

export async function getProjectSection() {
  const query = `*[_type == "projectSection"][0]{
    header,
    description
  }`;

  const sectionData = await client.fetch(query);
  return sectionData;
}