import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/sections/Navbar';
import { Intro } from './components/sections/Intro';
import { Qualifications } from './components/sections/Qualifications';
import { Projects } from './components/sections/Projects';
import { Footer } from './components/sections/Footer';

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main className="flex-grow flex flex-col items-center w-full px-margin md:px-margin max-w-7xl mx-auto space-y-[120px] pb-xl relative pt-[80px]">
        <Intro />
        <Qualifications />
        <Projects />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
