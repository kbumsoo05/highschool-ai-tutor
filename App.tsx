
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import VennDiagramSection from './components/VennDiagramSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 font-sans text-slate-800">
      <Header />
      <main>
        <HeroSection />
        <VennDiagramSection />
        <FeaturesSection />
        <HowItWorksSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
