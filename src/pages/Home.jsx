import Hero from '../components/Hero';
import About from '../components/About';
import PortfolioCategories from '../components/PortfolioCategories';
import Achievements from '../components/Achievements';
import Experience from '../components/Experience';
import Education from '../components/Education';

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <About />
      <PortfolioCategories />
      <Achievements />
      <Experience />
      <Education />
    </div>
  );
}
