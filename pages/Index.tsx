import { Helmet } from "react-helmet-async";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import Hero from "@/components/home/Hero";
import SocialProofBar from "@/components/home/SocialProofBar";
import WhatMakesDifferent from "@/components/home/WhatMakesDifferent";
import ServicesOverview from "@/components/home/ServicesOverview";
import TransformationHighlight from "@/components/home/TransformationHighlight";
import Testimonials from "@/components/home/Testimonials";
import SpecialsSection from "@/components/home/SpecialsSection";
import HomeFAQ from "@/components/home/HomeFAQ";
import FinalCTA from "@/components/home/FinalCTA";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Gym",
  name: "IronEdge Gym",
  image: "",
  url: "https://ironedgegym.com",
  telephone: "(512) 555-3847",
  email: "marcus@ironedgegym.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4820 Fitness Blvd",
    addressLocality: "Austin",
    addressRegion: "TX",
    postalCode: "78702",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "05:00", closes: "22:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "07:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "08:00", closes: "18:00" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "500",
  },
  priceRange: "$$",
};

const Index = () => {
  return (
    <>
      <Helmet>
        <title>IronEdge Gym Austin TX | Strength Training & Personal Coaching</title>
        <meta name="description" content="Austin's most results-driven gym. Expert coaching, proven programming, and a tight community. Claim your free 7-day trial today." />
        <link rel="canonical" href="https://ironedgegym.com" />
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      </Helmet>
      <Navbar />
      <main>
        <Hero />
        <SocialProofBar />
        <WhatMakesDifferent />
        <ServicesOverview />
        <TransformationHighlight />
        <Testimonials />
        <SpecialsSection />
        <HomeFAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileActionBar />
      {/* Spacer for mobile action bar */}
      <div className="h-14 lg:hidden" />
    </>
  );
};

export default Index;
