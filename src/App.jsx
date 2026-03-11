import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Nav onBookTable={() => setModalOpen(true)} />
      <main>
        <Hero onBookTable={() => setModalOpen(true)} />
        <About />
        <Menu />
        <Events onBookTable={() => setModalOpen(true)} />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer onBookTable={() => setModalOpen(true)} />
      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
