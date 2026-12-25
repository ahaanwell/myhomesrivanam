import AboutDeveloper from "@/components/AboutDeveloper";
import AmenitiesSection from "@/components/AmenitiesSection";
import BangaloreSection from "@/components/BangaloreSection";
import BlogSection from "@/components/BlogsSection";
import EMICalculator from "@/components/Emicalculator";
import FaqSection from "@/components/FaqSection";
import FloorPlanSection from "@/components/FloorPlanSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import InvestmentSection from "@/components/InvestmentSection";
import LocationSection from "@/components/LocationSection";
import MasterPlanSection from "@/components/MasterPlanSection";
import PriceListSection from "@/components/PriceListSection";
import ProjectHighlights from "@/components/ProjectHighlights";
import ReraLegalAndApproval from "@/components/ReraLegalAndApproval";
import SarjapurSection from "@/components/SarjapurSection";
import WhitefieldSection from "@/components/WhitefieldSection";
import { SITE_URL, HOME_TITLE, HOME_DESCRIPTION, projectNode } from "@/lib/seo";

export const dynamic = "force-dynamic";

// Title, description and social tags come from the root layout defaults
export const metadata = {
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  keywords: [
    "My Home Srivanam",
    "My Home Srivanam Bangalore",
    "My Home Srivanam Bengaluru",
    "My Home Srivanam Konadasapura Budigere Cross",
    "My Home Group Bangalore",
    "My Home Group first project in Bengaluru",
    "My Home Srivanam pre launch",
    "My Home Srivanam 2 BHK",
    "My Home Srivanam 3 BHK",
    "My Home Srivanam 4 BHK",
    "pre launch apartments Konadasapura Budigere Cross",
    "2, 3 and 4 BHK apartments East Bengaluru",
  ],
};

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#project` },
      primaryImageOfPage: `${SITE_URL}/images/banners/my-home-srivanam.webp`,
    },
    projectNode,
    // FAQ schema – keep in sync with components/FaqSection.jsx
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the entire project area of My Home Srivanam Whitefield?",
          acceptedAnswer: { "@type": "Answer", text: "My Home Srivanam is spread across 52 acres, with approximately 80% open space." },
        },
        {
          "@type": "Question",
          name: "How many towers and flats are there at My Home Srivanam Whitefield?",
          acceptedAnswer: { "@type": "Answer", text: "The project has 8 towers with approximately 1,840 homes. Each tower offers 4 or 6 apartments per floor." },
        },
        {
          "@type": "Question",
          name: "What is the current project status?",
          acceptedAnswer: { "@type": "Answer", text: "My Home Srivanam is a pre-launch apartment project. Possession details are coming soon." },
        },
        {
          "@type": "Question",
          name: "What is the RERA status for My Home Srivanam Whitefield?",
          acceptedAnswer: { "@type": "Answer", text: "Karnataka RERA approval has been applied for. Buyers should verify the current registration status on the official Karnataka RERA portal before making any payment." },
        },
        {
          "@type": "Question",
          name: "How can I get the most recent brochure for My Home Srivanam Whitefield?",
          acceptedAnswer: { "@type": "Answer", text: "You may get the most recent brochure by completing the inquiry form on this website or by contacting our adviser directly for project information, pricing, and site visit scheduling." },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
    />
    <HeroSection/>
    <ProjectHighlights/>
    <PriceListSection/>
    <EMICalculator/>
    <FloorPlanSection/>
    <MasterPlanSection/>
    <AmenitiesSection/>
    <GallerySection/>
    <LocationSection/>
    <WhitefieldSection/>
    <SarjapurSection/>
    <BangaloreSection/>
    <InvestmentSection/>
    <ReraLegalAndApproval/>
    <AboutDeveloper/>
    <FaqSection/>
    <BlogSection/>
    </>
  );
}
