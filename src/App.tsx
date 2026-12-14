import { MotionConfig } from 'framer-motion';
import { AmbientCursor } from './components/AmbientCursor';
import { ArchitecturalLoader } from './components/ArchitecturalLoader';
import { CapabilitiesMarquee } from './components/CapabilitiesMarquee';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ImpactMetrics } from './components/ImpactMetrics';
import { Navbar } from './components/Navbar';
import { ProcessTimeline } from './components/ProcessTimeline';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ProjectsShowcase } from './components/ProjectsShowcase';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AmbientCursor />
      <ArchitecturalLoader />
      <Navbar />
      <main>
        <HeroSection />
        <CapabilitiesMarquee />
        <ImpactMetrics />
        <ProjectsShowcase />
        <ProcessTimeline />
        <ProjectEstimator />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
