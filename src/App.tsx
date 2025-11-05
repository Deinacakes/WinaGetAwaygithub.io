import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { GiveawayOverview } from "./components/GiveawayOverview";
import { PrizeDetails } from "./components/PrizeDetails";
import { HowToEnter } from "./components/HowToEnter";
import { ChooseYourAdventure } from "./components/ChooseYourAdventure";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <div id="overview">
        <GiveawayOverview />
      </div>
      <div id="prize">
        <PrizeDetails />
      </div>
      <div id="how-to-enter">
        <HowToEnter />
      </div>
      <div id="shop">
        <ChooseYourAdventure />
      </div>
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}
