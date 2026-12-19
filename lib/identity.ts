import { site } from "@/lib/constants";

/** One identity for search engines. Every page points at the same two ids, so a company that shares
 * part of our name is not mistaken for this one.
 */
export const organizationId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

/** Profiles that represent OneAI Labs itself and that the company has confirmed. Leave community and
 * personal accounts out: `sameAs` states that the profile and the company are the same thing.
 */
export const officialProfiles: readonly string[] = ["https://x.com/WAOConnectOne"];

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  alternateName: ["ONEAI LABS", "OneAI Labs Malaysia"],
  legalName: site.legalName,
  url: site.url,
  logo: { "@type": "ImageObject", url: `${site.url}/brand/oneai-v4.1-symbol-black.svg` },
  email: site.email,
  description: "OneAI Labs is a Malaysian AI company that develops TheOne, an AI agent workspace, and researches inference, reasoning and optimisation systems including OneGPU, OneMind and OneYi.",
  disambiguatingDescription: "ONEAI LABS SDN. BHD., incorporated in Malaysia in 2026, at oneailabs.ai.",
  foundingDate: "2026-05-18",
  identifier: site.registrationNo,
  address: { "@type": "PostalAddress", addressCountry: "MY" },
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, url: `${site.url}/contact` },
  ...(officialProfiles.length ? { sameAs: officialProfiles } : {})
};
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  alternateName: "ONEAI LABS",
  url: site.url,
  publisher: { "@id": organizationId },
  inLanguage: ["en", "zh-CN"]
};
