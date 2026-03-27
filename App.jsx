import React, { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css'; 

function App() {
  useEffect(() => {
    // Injecting custom CSS for hover animations and smooth scrolling
    const style = document.createElement('style');
    style.innerHTML = `
      .project-card {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }
      .project-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
      }
      html {
        scroll-behavior: smooth;
      }
      body {
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="App">
      <Navigation />
      <Hero />
      <Projects />
      <Contact />
      <footer className="bg-dark text-white text-center py-4">
        <p className="mb-0 text-muted">&copy; 2026 My Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
