import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SDGSection from './components/SDGSection';
import Programs from './components/Programs';
import GetInvolved from './components/GetInvolved';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#1A1A1A] text-white">
      <Navbar />
      <Hero />
      <SDGSection />
      <Programs />
      <GetInvolved />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
