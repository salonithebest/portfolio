import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ProjectShowcase from './components/ProjectShowcase';
import Terminal from './components/Terminal';
import Hackathon from './components/Hackathon';
import About from './components/About';
import Skills from './components/Skills';
import Creator from './components/Creator';
import Contact from './components/Contact';
import { useScrollVelocity } from './hooks/useVelocity';

export default function App() {
  useScrollVelocity();
  return (
    <div className="app">
      <a href="#work" className="skip-link">Skip to projects</a>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <ProjectShowcase />
        <Terminal />
        <Hackathon />
        <About />
        <Skills />
        <Creator />
      </main>
      <Contact />
    </div>
  );
}
