import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Map from './components/Map';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-brand-dark min-h-screen text-white selection:bg-brand-orange selection:text-white font-sans">
      <Navbar />
      <Hero />
      <Stats />
      <Map />
      <Footer />
    </div>
  );
}

export default App;
