import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Facilities from "./components/Facilities";
import BookingForm from "./components/BookingForm";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Calendar, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function App() {
  const [showFloatingCTA, setShowFloatingCTA] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingCTA(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-neon selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Why Choose Us Section */}
        <section className="py-24 bg-white/5 border-y border-white/5">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { title: "Premium Turf", desc: "International standard playing surfaces for all sports." },
                { title: "24/7 Availability", desc: "We never close. Play whenever you want, day or night." },
                { title: "Professional Staff", desc: "Expert management and coaching available on request." },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <h3 className="text-xl font-black uppercase italic mb-4 text-neon">{item.title}</h3>
                  <p className="text-muted-foreground font-medium">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Facilities />
        <BookingForm />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {/* Floating CTA */}
      <AnimatePresence>
        {showFloatingCTA && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-8 right-8 z-50 flex flex-col gap-4"
          >
            <Button 
              size="lg" 
              className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 p-0 shadow-2xl glow-neon border-none"
              onClick={() => window.open("https://wa.me/923390390069", "_blank")}
            >
              <MessageSquare className="w-6 h-6" />
            </Button>
            <Button 
              size="lg" 
              className="bg-neon hover:bg-neon/90 text-black font-black rounded-full px-8 h-14 shadow-2xl glow-neon"
              onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Calendar className="w-5 h-5 mr-2" />
              BOOK NOW
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
