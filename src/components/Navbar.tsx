import { motion } from "motion/react";
import { Menu, X, Phone, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Facilities", href: "#facilities" },
  { name: "Booking", href: "#booking" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-4" : "py-8"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-neon rounded-lg flex items-center justify-center rotate-12 glow-neon">
              <span className="text-black font-black text-2xl -rotate-12">X</span>
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase">
              The Arena <span className="text-neon">X</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hidden md:flex items-center gap-1 glass px-6 py-2 rounded-full"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium hover:text-neon transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-4"
          >
            <Button variant="ghost" className="text-white hover:text-neon">
              <Phone className="w-4 h-4 mr-2" />
              +92 339 0390069
            </Button>
            <Button className="bg-neon text-black hover:bg-neon/90 font-bold rounded-full px-8">
              Book Now
            </Button>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden glass mt-4 mx-6 rounded-2xl overflow-hidden"
        >
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium hover:text-neon transition-colors"
              >
                {link.name}
              </a>
            ))}
            <hr className="border-white/10" />
            <Button className="bg-neon text-black hover:bg-neon/90 font-bold w-full">
              Book Now
            </Button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
