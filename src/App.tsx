import { useState, useEffect } from 'react';
import {
  PortfolioData,
  loadPortfolioData,
  savePortfolioData,
  resetPortfolioData,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() =>
    loadPortfolioData()
  );

  useEffect(() => {
    savePortfolioData(portfolioData);
  }, [portfolioData]);

  const handleResetEdits = () => {
    setPortfolioData(resetPortfolioData());
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EBDD] text-[#392B2B]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience
          items={portfolioData.experience}
          onChange={(experience) =>
            setPortfolioData((prev) => ({ ...prev, experience }))
          }
        />
        <Projects
          projects={portfolioData.projects}
          onChange={(projects) =>
            setPortfolioData((prev) => ({ ...prev, projects }))
          }
        />
        <Education />
        <Achievements
          achievements={portfolioData.achievements}
          onChange={(achievements) =>
            setPortfolioData((prev) => ({ ...prev, achievements }))
          }
        />
        <Contact
          contact={portfolioData.contact}
          onChange={(contact) =>
            setPortfolioData((prev) => ({ ...prev, contact }))
          }
        />
      </main>
      <Footer onResetEdits={handleResetEdits} />
    </div>
  );
}
