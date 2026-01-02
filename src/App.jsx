import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs'; // <-- The new unified component
import SectionSeparator from './components/SectionSeparator';
import Schedule from './components/Schedule';
import Sessions from './components/Sessions';
import Register from './components/Register';
import Footer from './components/Footer';
import BackgroundWrapper from './components/BackgroundWrapper';

function App() {
  return (
    <BackgroundWrapper>
      <Navbar />
      <Hero />
      
      {/* Unified About + Gallery + Legacy Section */}
      <AboutUs />
      
      <SectionSeparator title="EVENT SCHEDULE" />
      <Schedule />
      
      <SectionSeparator title="TECH STACK" />
      <Sessions />
      
      <Register />
      <Footer />
    </BackgroundWrapper>
  );
}

export default App;