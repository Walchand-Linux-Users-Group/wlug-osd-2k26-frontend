import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs'; // <-- The new unified component
import SectionSeparator from './components/SectionSeparator';
import Schedule from './components/Schedule';
import Sessions from './components/Sessions';
import Register from './components/Register';
import Footer from './components/Footer';
import BackgroundWrapper from './components/BackgroundWrapper';
import RegistrationClosed from './components/RegistrationClosed';

function App() {
  return (
    <BackgroundWrapper>
      <Navbar />
      <Hero />
      
      {/* Unified About + Gallery + Legacy Section */}
      
      <SectionSeparator title="EVENT SCHEDULE" />
      <Schedule />
      
      <SectionSeparator title="TECH STACK" />
      <Sessions />
      
      <AboutUs />
      <Register />
      {/* <RegistrationClosed /> */}
      <Footer />
    </BackgroundWrapper>
  );
}

export default App;