import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BookingWidget from '@/components/BookingWidget';
import Benefits from '@/components/Benefits';
import GlobeDestinations from '@/components/GlobeDestinations';
import VacationPackages from '@/components/VacationPackages';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <BookingWidget />
        <Benefits />
        <GlobeDestinations />
        <VacationPackages />
      </main>

      <Footer />

      {/* AI Chatbot — fixed floating widget */}
      <ChatBot />
    </>
  );
}
