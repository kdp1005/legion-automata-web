import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Capabilities from './components/Capabilities';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen grid-bg">
      <Navbar />
      <Hero />
      <Services />
      <Capabilities />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
