import React from 'react';
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Cards from "./Components/Cards";  
import Featured from "./Components/Featured";
import HowItWorks from "./Components/HowItWorks";
import Testimonials from "./Components/Testimonials";
import Cta from "./Components/Cta";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Cards />
        <Featured />
        <HowItWorks />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </>
  );
};

export default App;