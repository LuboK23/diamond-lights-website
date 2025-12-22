import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { InstagramFeed } from "./components/InstagramFeed";
import { BookingSection } from "./components/BookingSection";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { FloatingBookButton } from "./components/FloatingBookButton";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <InstagramFeed />
      <BookingSection />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingBookButton />
      <Toaster position="top-center" />
    </div>
  );
}