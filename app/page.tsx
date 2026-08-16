import Loader from '@/components/Loader';
import ParticleField from '@/components/ParticleField';
import ScrollProgress from '@/components/ScrollProgress';
import DotNav from '@/components/DotNav';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Proof from '@/components/Proof';
import ThreadFeature from '@/components/ThreadFeature';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Connector from '@/components/Connector';

export default function Home() {
  return (
    <>
      <Loader />
      <ParticleField />
      <ScrollProgress />
      <DotNav />
      <Nav />

      <main>
        <Hero />
        <Services />
        <Connector />
        <Process />
        <Connector />
        <Proof />
        <ThreadFeature />
        <Projects />
        <Connector />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
