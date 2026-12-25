import BlogSection from "@/components/BlogsSection";
import LocationPage from "./LocationPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/location",
  name: "Location",
  title: "My Home Srivanam Location & Connectivity Guide",
  description:
    "Explore My Home Srivanam Location, road connectivity, Whitefield access, nearby infrastructure, public transport, daily living convenience and investment potential in East Bengaluru.",
  keywords: [
    "My Home Srivanam location",
    "My Home Srivanam address",
    "My Home Srivanam Konadasapura Budigere Cross",
    "My Home Srivanam connectivity",
    "apartments near Konadasapura Budigere Cross",
  ],
};

// FAQ schema – keep in sync with the FAQ section in LocationPage.jsx
const FAQS = [
  {
    q: "Where is My Home Srivanam located?",
    a: "My Home Srivanam is located on Konadasapura, Budigere Cross, on Whitefield–Hoskote Road, East Bengaluru.",
  },
  {
    q: "Which roads connect to the My Home Srivanam location?",
    a: "The project corridor connects to SH-35, Kondasapura Road and BDA Road, which link the site with Whitefield, Hoskote and nearby neighbourhoods.",
  },
  {
    q: "Is My Home Srivanam close to Whitefield?",
    a: "Yes. My Home Srivanam is on the Konadasapura/Budigere Cross area, giving road access to Whitefield, a well-established employment and residential hub in East Bengaluru. Actual travel time depends on traffic and your destination.",
  },
  {
    q: "Is there metro connectivity near My Home Srivanam?",
    a: "Buyers should check the nearest operational metro station, bus stops and feeder services from the project entrance, and should not rely on proposed routes until they are operational.",
  },
  {
    q: "Are schools, hospitals and shopping available near My Home Srivanam?",
    a: "Buyers should verify nearby schools, hospitals and daily-needs stores along with realistic travel times.",
  },
  {
    q: "Is My Home Srivanam a good location for investment?",
    a: "East Bengaluru has strong employment and infrastructure activity, but appreciation is never guaranteed. Buyers should compare prices, rental demand and RERA approvals before investing in this pre-launch project.",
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
      <LocationPage />
      <BlogSection/>
    </>
  );
}
