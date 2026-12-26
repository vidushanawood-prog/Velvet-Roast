import { useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SignatureMenu from './components/SignatureMenu';
import StorySection from './components/StorySection';
import ReservationFooter from './components/ReservationFooter';

export default function App() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToReserve = useCallback(() => {
    const reserveSection = document.getElementById('reserve');
    if (reserveSection) {
      reserveSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 500);
  }, []);

  return (
    <div className="min-h-screen bg-[#140E0B] text-[#F3ECE1]">
      <Navbar onReserveClick={scrollToReserve} />
      <main>
        <Hero onReserveClick={scrollToReserve} />
        <SignatureMenu />
        <StorySection />
      </main>
      <ReservationFooter nameInputRef={nameInputRef} />
    </div>
  );
}
