import Footer from './components/layout/Footer.jsx';
import Header from './components/layout/Header.jsx';
import About from './components/sections/About.jsx';
import Agents from './components/sections/Agents.jsx';
import Experience from './components/sections/Experience.jsx';
import Hero from './components/sections/Hero.jsx';
import Mobile from './components/sections/Mobile.jsx';
import Method from './components/sections/Method.jsx';
import Projects from './components/sections/Projects.jsx';
import Space from './components/sections/Space.jsx';
import { Contact, Stack } from './components/sections/StackContact.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Aller au contenu</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Agents />
        <Space />
        <Method />
        <Experience />
        <Projects />
        <Mobile />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
