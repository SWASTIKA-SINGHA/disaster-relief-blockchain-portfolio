import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import Solution from './components/Solution';
import Features from './components/Features';
import TechStack from './components/TechStack';
import Architecture from './components/Architecture';
import UseCases from './components/UseCases';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <Hero />
      <ProblemStatement />
      <Solution />
      <Features />
      <TechStack />
      <Architecture />
      <UseCases />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
