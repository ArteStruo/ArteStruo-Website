import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Statement from '@/components/Statement';
import Automation from '@/components/Automation';
import Work from '@/components/Work';
import Process from '@/components/Process';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

/*
  Plan (tasteskill deal):
  kind software (a software, app and AI studio) · client colours from the new Varietic logo
  (green-black V, vermilion, amber and teal strips, warm paper ground) · type funnel (Funnel Display / Funnel Sans + DM Mono)
  · hero product (the 3D Varietic V on the stage) · nav-centre · footer-statement · close-word
  · rhythm surface-pairs (+ one inverse band for AI) · buttons pill · mark: client logo
  · moment word-highlight (the statement section) · effect: the R3F hero scene
*/

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <Statement />
        <Automation />
        <Work />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
