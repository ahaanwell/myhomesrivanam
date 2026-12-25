import ContactPage from "./ContactPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/contact",
  name: "Contact",
  title: "Contact My Home Srivanam",
  description:
    "Contact My Home Srivanam for price, floor plan, brochure, payment plan, site visit and project information.",
  keywords: [
    "My Home Srivanam contact",
    "My Home Srivanam phone number",
    "My Home Srivanam enquiry",
    "My Home Srivanam site visit",
  ],
};

export const metadata = pageMetadata(PAGE);

export default function Page() {
  const schema = pageSchema(PAGE);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ContactPage />
    </>
  );
}
