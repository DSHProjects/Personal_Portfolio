import { client } from "./sanity";

export async function getHomeSection() {
  const query = `*[_type == "homeSection"][0]{
    greeting,
    subtitle,
    buttons[]{
      text,
      link
    },
    techLogos[]{
      name,
      "iconUrl": icon.asset->url
    }
  }`;

  const home = await client.fetch(query);
  return home;
}
