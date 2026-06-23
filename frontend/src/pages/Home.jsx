import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturesSection from '../components/home/FeaturesSection';
import ThreeScene from '../components/home/ThreeScene';

const Home = () => {
  return (
    <div className="relative">
      <HeroSection />
      <ThreeScene />
      <FeaturesSection />
    </div>
  );
};

export default Home;