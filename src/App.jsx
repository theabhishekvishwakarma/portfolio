import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import './styles/globals.css';
import './styles/animations.css';

// Components
import Header from "./components/Layout/Header.jsx";
import Footer from "./components/Layout/Footer.jsx";
import Hero from "./components/Sections/Hero.jsx";
import About from "./components/Sections/About.jsx";
import Skills from "./components/Sections/Skills.jsx";
import ProjectGrid from "./components/Sections/Projects/ProjectGrid.jsx";
import Contact from "./components/Sections/Contact.jsx";

import LoadingScreen from "./components/UI/LoadingScreen.jsx";
import CustomCursor from "./components/UI/CustomCursor.jsx";
import AnimatedBackground from "./components/UI/AnimatedBackground.jsx";

function App() {
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <div className="App relative">
        <CustomCursor />
        <AnimatedBackground />
        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <ProjectGrid />
          <Contact />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
