import { client } from "./sanity";

type AboutSection = {
  header: string;

  intro: {
    title?: string;
    text?: string;
  };

  whatIDo: string[];
  techStack: string[];

  stats: {
    value?: string;
    label?: string;
  }[];

  socials: {
    label?: string;
    url?: string;
  }[];
};

export async function getAboutSection(): Promise<AboutSection> {
  return await client.fetch(`*[_type == "aboutSection"][0]`);
}
