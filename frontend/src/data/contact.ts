import { client } from "./sanity";

type Contact = {
  label: "Email" | "Phone" | "Other";
  value: string;
};

export type ContactInfo = {
  title: string;
  contacts: Contact[];
};

export async function getContactInfo(): Promise<ContactInfo> {
  const query = `*[_type == "contactInfo"][0]{
    title,
    contacts[]{
      label,
      value
    }
  }`;

  const contactInfo = await client.fetch<ContactInfo>(query);
  return contactInfo;
}