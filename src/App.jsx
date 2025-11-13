import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/hero/Hero';
import FeaturesSection from './components/FeaturesSection';
import Ingredients from './components/Ingredients';
import BrandsShowcase from './components/BrandsShowcase';
import Footer from './components/Footer';
import MakeHotChocolate from './components/MakeHotChocolate';
import Services from './components/Services';
import CustomCursor from './Cursor/CustomCursor';

const App = () => {
  return (
    <div className="bg-gradient-to-b from-yellow-50 via-orange-100 to-yellow-200 min-h-screen overflow-x-hidden relative">
      <CustomCursor />
      <Navbar />
      <Hero />
      <FeaturesSection />
      <Ingredients />
      <BrandsShowcase />
      <Services />
      <MakeHotChocolate />
      <Footer />
    </div>
  );
};

export default App;
