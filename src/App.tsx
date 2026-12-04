import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Certifications } from './sections/Certifications';
import EducationAndCertifications from './sections/EducationAndCertifications';
import { Journey } from './sections/Journey';
import { SocialLinks } from './sections/SocialLinks';
import { Divider } from './components/ui/Divider';
import { ProjectDetail } from './sections/ProjectDetail';
import { content } from './data/content';

import { StickyNavbar } from './components/Navigation/StickyNavbar';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  useEffect(() => {
    // Force scroll to top and disable browser scroll restoration on reload
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Small delay to ensure smooth entrance
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/project/')) {
        const id = hash.replace('#/project/', '');
        setActiveProjectId(id);
      } else {
        setActiveProjectId(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!activeProjectId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeProjectId]);

  const selectedProject = content.projects.find(p => p.id === activeProjectId);

  const handleSelectProject = (id: string) => {
    window.location.hash = `#/project/${id}`;
  };

  return (
    <div className="bg-bg-dark min-h-screen text-text-primary selection:bg-accent/30 selection:text-accent font-sans">
      <StickyNavbar />
      
      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[60] bg-bg-dark"
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Divider />
        <Experience />
        <Divider />
        <Projects onSelectProject={handleSelectProject} />
        <Divider />
        <Certifications />
        <Divider />
        <EducationAndCertifications />
        <Divider />
        <Journey />
        <Divider />
        <SocialLinks />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border py-8 text-center bg-bg-dark">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-text-muted">
          <p>© {new Date().getFullYear()} Mann Vaswani.</p>
        </div>
      </footer>

      {/* Project Detail Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="fixed inset-0 z-[60] bg-bg-dark"
          >
            <ProjectDetail 
              project={selectedProject} 
              onClose={() => {
                window.location.hash = '#work';
              }} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
