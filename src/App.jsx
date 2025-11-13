import React from 'react';
import { HashRouter as Router } from 'react-router-dom'; // Changed to HashRouter
import './styles/globals.css';
import './styles/animations.css';

// Components
import LoadingScreen from './components/UI/LoadingScreen';
import CustomCursor from './components/UI/CustomCursor';
import AnimatedBackground from './components/UI/AnimatedBackground';
import Header from './components/Layout/Header';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Skills from './components/Sections/Skills';
import Projects from './components/Sections/Projects/ProjectGrid';
import Contact from './components/Sections/Contact';
import Footer from './components/Layout/Footer';

function App() {
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Router> {/* Now using HashRouter for Vercel */}
      <div className="App relative">
        <CustomCursor />
        <AnimatedBackground />
        
        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;