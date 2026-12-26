import { client } from "./sanity";

export async function getProjectCards() {
  const query = `*[_type == "projectCard"] | order(order asc){
    badge,
    title,
    description,
    tags,
    buttonText,
    href,
    "imageUrl": image.asset->url
  }`;

  const cards = await client.fetch(query);
  return cards;
}
