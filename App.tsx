import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, lazy, Suspense } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const GymMembership = lazy(() => import("./pages/services/GymMembership"));
const PersonalTraining = lazy(() => import("./pages/services/PersonalTraining"));
const SmallGroupTraining = lazy(() => import("./pages/services/SmallGroupTraining"));
const BodyTransformation = lazy(() => import("./pages/services/BodyTransformation"));
const StrengthConditioning = lazy(() => import("./pages/services/StrengthConditioning"));
const NutritionCoaching = lazy(() => import("./pages/services/NutritionCoaching"));
const OnlineTraining = lazy(() => import("./pages/services/OnlineTraining"));
const CorporateWellness = lazy(() => import("./pages/services/CorporateWellness"));
const DayPasses = lazy(() => import("./pages/services/DayPasses"));
const YouthTraining = lazy(() => import("./pages/services/YouthTraining"));
const RoundRock = lazy(() => import("./pages/locations/RoundRock"));
const CedarPark = lazy(() => import("./pages/locations/CedarPark"));
const Pflugerville = lazy(() => import("./pages/locations/Pflugerville"));
const Georgetown = lazy(() => import("./pages/locations/Georgetown"));
const Kyle = lazy(() => import("./pages/locations/Kyle"));
const Buda = lazy(() => import("./pages/locations/Buda"));
const Lakeway = lazy(() => import("./pages/locations/Lakeway"));
const Manor = lazy(() => import("./pages/locations/Manor"));
const Hutto = lazy(() => import("./pages/locations/Hutto"));
const Remote = lazy(() => import("./pages/locations/Remote"));
const Reviews = lazy(() => import("./pages/Reviews"));
const Specials = lazy(() => import("./pages/Specials"));
const Contact = lazy(() => import("./pages/Contact"));

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/gym-membership" element={<GymMembership />} />
              <Route path="/services/personal-training" element={<PersonalTraining />} />
              <Route path="/services/small-group-training" element={<SmallGroupTraining />} />
              <Route path="/services/body-transformation" element={<BodyTransformation />} />
              <Route path="/services/strength-conditioning" element={<StrengthConditioning />} />
              <Route path="/services/nutrition-coaching" element={<NutritionCoaching />} />
              <Route path="/services/online-training" element={<OnlineTraining />} />
              <Route path="/services/corporate-wellness" element={<CorporateWellness />} />
              <Route path="/services/day-passes" element={<DayPasses />} />
              <Route path="/services/youth-training" element={<YouthTraining />} />
              <Route path="/locations/round-rock" element={<RoundRock />} />
              <Route path="/locations/cedar-park" element={<CedarPark />} />
              <Route path="/locations/pflugerville" element={<Pflugerville />} />
              <Route path="/locations/georgetown" element={<Georgetown />} />
              <Route path="/locations/kyle" element={<Kyle />} />
              <Route path="/locations/buda" element={<Buda />} />
              <Route path="/locations/lakeway" element={<Lakeway />} />
              <Route path="/locations/manor" element={<Manor />} />
              <Route path="/locations/hutto" element={<Hutto />} />
              <Route path="/locations/remote" element={<Remote />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/specials" element={<Specials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
