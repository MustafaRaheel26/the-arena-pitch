import { motion } from "motion/react";
import { Instagram, Facebook, Twitter, Youtube, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-neon rounded-lg flex items-center justify-center rotate-12 glow-neon">
                <span className="text-black font-black text-2xl -rotate-12">X</span>
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase">
                The Arena <span className="text-neon">X</span>
              </span>
            </div>
            <p className="text-muted-foreground font-medium leading-relaxed">
              Karachi's premier indoor sports arena. Experience world-class facilities, professional coaching, and a vibrant sports community.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-neon hover:border-neon transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black uppercase italic mb-8 tracking-widest">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "Facilities", "Booking", "Reviews", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-muted-foreground hover:text-neon flex items-center group transition-colors">
                    <ArrowUpRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Facilities */}
          <div>
            <h4 className="text-white font-black uppercase italic mb-8 tracking-widest">Our Arenas</h4>
            <ul className="space-y-4">
              {["Indoor Cricket", "Futsal Court", "Padel Court", "Badminton", "Table Tennis", "Snooker"].map((item) => (
                <li key={item}>
                  <a href="#facilities" className="text-muted-foreground hover:text-neon flex items-center group transition-colors">
                    <ArrowUpRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-black uppercase italic mb-8 tracking-widest">Stay Updated</h4>
            <p className="text-muted-foreground mb-6 text-sm">Subscribe to get updates on tournaments and special offers.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-neon transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-neon text-black font-bold px-4 py-1.5 rounded-lg text-xs uppercase">
                Join
              </button>
            </div>
            <div className="mt-8 p-4 glass rounded-2xl border-neon/20">
              <div className="text-neon font-black text-xl mb-1 uppercase italic">Open 24/7</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Play anytime you want</div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-xs font-medium">
            © 2026 The Arena X. All rights reserved. 
            <span className="ml-4 text-neon/50">Women-owned business.</span>
          </p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
