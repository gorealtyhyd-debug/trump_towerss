import { Header } from "@/components/sections/Header";
import { MobileMenu } from "@/components/sections/MobileMenu";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Overview } from "@/components/sections/Overview";
import { Highlights } from "@/components/sections/Highlights";
import { Vista } from "@/components/sections/Vista";
import { MasterPlan } from "@/components/sections/MasterPlan";
import { Residences } from "@/components/sections/Residences";
import { FloorPlans } from "@/components/sections/FloorPlans";
import { Pricing } from "@/components/sections/Pricing";
import { Clubhouse } from "@/components/sections/Clubhouse";
import { Amenities } from "@/components/sections/Amenities";
import { Signature } from "@/components/sections/Signature";
import { Location } from "@/components/sections/Location";
import { Legacy } from "@/components/sections/Legacy";
import { Value } from "@/components/sections/Value";
import { Faq } from "@/components/sections/Faq";
import { Enquiry } from "@/components/sections/Enquiry";
import { Footer } from "@/components/sections/Footer";
import { EnquiryModal } from "@/components/sections/EnquiryModal";
import { FloatingButton } from "@/components/sections/FloatingButton";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Overview />
        <Highlights />
        <Vista />
        <MasterPlan />
        <Residences />
        <FloorPlans />
        <Pricing />
        <Clubhouse />
        <Amenities />
        <Signature />
        <Location />
        <Legacy />
        <Value />
        <Faq />
        <Enquiry />
      </main>
      <Footer />
      <MobileMenu />
      <EnquiryModal />
      <FloatingButton />
    </>
  );
}
