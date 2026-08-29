import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { CoffeeSection } from "@/components/site/coffee-section";
import { FindYourCup } from "@/components/site/find-your-cup";
import { BeanToCup } from "@/components/site/bean-to-cup";
import { RoasterySection } from "@/components/site/roastery";
import { SpaceSection } from "@/components/site/space-section";
import { StorySection } from "@/components/site/story-section";
import { LearnSection } from "@/components/site/learn-section";
import { WholesaleSection } from "@/components/site/wholesale-section";
import { VisitSection } from "@/components/site/visit-section";
import { ContactSection } from "@/components/site/contact-section";
import { Footer } from "@/components/site/footer";

/**
 * Coffee Nation — website concept.
 *
 * A single-page narrative (the preview sandbox serves `/` only):
 * hero → coffee → find your cup → craft → beans → space → story →
 * learn → wholesale → visit → contact → footer.
 * Each section is a self-contained component reading exclusively from
 * the content layer in src/content — split into routes later by moving
 * these components under app routes without rewriting them.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CoffeeSection />
        <FindYourCup />
        <BeanToCup />
        <RoasterySection />
        <SpaceSection />
        <StorySection />
        <LearnSection />
        <WholesaleSection />
        <VisitSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
