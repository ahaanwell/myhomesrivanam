import BlogSection from "@/components/BlogsSection";
import MasterPlanPage from "./MasterPlanPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/master-plan",
  name: "Master Plan",
  title: "My Home Srivanam Master Plan, Layout & Amenities",
  description:
    "Explore the My Home Srivanam Master Plan, including tower layout, landscaped spaces, clubhouse, amenities and internal access routes in East Bengaluru.",
  keywords: [
    "My Home Srivanam master plan",
    "My Home Srivanam site plan",
    "My Home Srivanam layout",
    "My Home Srivanam towers",
    "My Home Srivanam 52 acres",
  ],
  image: { url: "/images/master-plan.webp", width: 1250, height: 750, alt: "My Home Srivanam master plan" },
};

// FAQ schema – keep in sync with the FAQ section in MasterPlanPage.jsx
const FAQS = [
  {
    q: "What is the total land area of My Home Srivanam?",
    a: "My Home Srivanam is being developed on 52 acres on Konadasapura, Budigere Cross, on Whitefield–Hoskote Road, East Bengaluru.",
  },
  {
    q: "How many towers are there in the My Home Srivanam master plan?",
    a: "My Home Srivanam comprises 8 residential towers with approximately 1,840 homes. Each tower offers 4 or 6 apartments per floor.",
  },
  {
    q: "How big is the clubhouse at My Home Srivanam?",
    a: "The proposed development includes a 50,000 sq. ft. clubhouse and 40+ indoor and outdoor amenities across the community.",
  },
  {
    q: "How many apartments are there on each floor?",
    a: "Each tower offers 4 or 6 apartments per floor.",
  },
  {
    q: "Is the My Home Srivanam master plan final?",
    a: "No. My Home Srivanam is in the pre-launch phase, so the final approved master plan may differ from preliminary information. Buyers should rely on the latest official documents and RERA application status.",
  },
  {
    q: "How can I download the My Home Srivanam master plan?",
    a: "You can request the My Home Srivanam master plan using the Download option on this page. The official approved layout will be shared once the project launches.",
  },
];

export const metadata = pageMetadata(PAGE);

export default function Page() {
  const schema = pageSchema(PAGE);
  schema["@graph"].push({
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <MasterPlanPage />
      <BlogSection/>
    </>
  );
}
