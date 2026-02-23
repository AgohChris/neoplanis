import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Architecture from './components/Architecture';
import Problematic from './components/Problematic';
import Solution from './components/Solution';
import OfflineMode from './components/OfflineMode';
import Exams from './components/Exams';
import HowItWorks from './components/HowItWorks';
import Security from './components/Security';
import Pricing from './components/Pricing';
import CTAFinal from './components/CTAFinal';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Architecture />
        <Problematic />
        <Solution />
        <OfflineMode />
        <Exams />
        <HowItWorks />
        <Security />
        <Pricing />
        <CTAFinal />
        <Footer />
      </main>
    </>
  );
}

export default App;
