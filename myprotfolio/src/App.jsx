import './App.css'
import React from 'react';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import Headline from './Components/Headline/Headline';
import Services from './Components/Services/Services';
import AboutMe from './Components/AboutMe/AboutMe';
import Projects from './Components/Project/Projects';
import Education from './Components/Education/Education';
import ContactME from './Components/ContactMe/ContactME';
import Footer from './Components/Footer/Footer';




function App() {
  return (
    <div >
      <div >
        <Navbar />
        <Hero />
        <Headline />
        <Services />
        <AboutMe />
        <Projects />
        <Headline />
        <Education />
        <Headline />
        <ContactME />
        <Headline />
        <Footer />
      </div>
    </div>
  )
}

export default App;
