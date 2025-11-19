import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Archive } from './components/Archive';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'archive'>('home');

  return (
    <main className="bg-cream min-h-screen text-charcoal selection:bg-lavender selection:text-charcoal overflow-x-hidden">
      <Navbar onViewChange={setView} />
      
      {view === 'home' ? (
        <>
          <Hero />
          <About />
          <Gallery onViewArchive={() => setView('archive')} />
          <Contact />
        </>
      ) : (
        <Archive onBack={() => setView('home')} />
      )}
      
      <Footer />
    </main>
  );
};

export default App;