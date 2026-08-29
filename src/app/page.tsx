import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { CoffeeSection } from "@/components/site/coffee-section";
import { FindYourCup } from "@/components/site/find-your-cup";
import { BeanToCup } from "@/components/site/bean-to-cup";
import { RoasterySection } from "@/components/site/roastery";
import { FilmSection } from "@/components/site/film-section";
import { SpaceSection } from "@/components/site/space-section";
import { ReviewsSection } from "@/components/site/reviews-section";
import { StorySection } from "@/components/site/story-section";
import { LearnSection } from "@/components/site/learn-section";
import { WholesaleSection } from "@/components/site/wholesale-section";
import { FaqSection } from "@/components/site/faq-section";
import { FaqJsonLd } from "@/components/site/faq-jsonld";
import { VisitSection } from "@/components/site/visit-section";
import { ContactSection } from "@/components/site/contact-section";
import { BackToTop } from "@/components/site/back-to-top";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { Tray } from "@/components/site/tray";
import { Footer } from "@/components/site/footer";
import { LanguageProvider } from "@/lib/lang-context";
import { ShortlistProvider } from "@/lib/shortlist-context";
import { SkipLink } from "@/components/site/skip-link";

/**
 * Coffee Nation — website concept.
 *
 * A single-page narrative (the preview sandbox serves `/` only):
 * hero → coffee → find your cup → craft → beans → film → space →
 * reviews → story → learn → wholesale → faq → visit → contact → footer.
 * Each section is a self-contained component reading exclusively from
 * the content layer in src/content — split into routes later by moving
 * these components under app routes without rewriting them.
 *
 * Trilingual: the LanguageProvider switches the whole experience between
 * EN, RU and UZ (dictionary in src/content/i18n.ts + content overrides in
 * src/content/i18n-ru-content.ts + the UZ dictionary in i18n-uz.ts).
 */
export default function Home() {
  return (
    <LanguageProvider>
      <ShortlistProvider>
        <div className="flex min-h-screen flex-col">
        <SkipLink />
        <Navbar />
        <main id="main" className="flex-1">
          <Hero />
          <CoffeeSection />
          <FindYourCup />
          <BeanToCup />
          <RoasterySection />
          <FilmSection />
          <SpaceSection />
          <ReviewsSection />
          <StorySection />
          <LearnSection />
          <WholesaleSection />
          <FaqSection />
          <VisitSection />
          <ContactSection />
        </main>
        <BackToTop />
        <Tray />
        <MobileActionBar />
        <Footer />
        <FaqJsonLd />
      </div>
      </ShortlistProvider>
    </LanguageProvider>
  );
}
