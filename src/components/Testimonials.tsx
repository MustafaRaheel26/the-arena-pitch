import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Ali Raza",
    role: "Corporate Team Lead",
    content: "Amazing facility, perfect for indoor games and tournaments. The lighting and turf quality are top-notch.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=ali"
  },
  {
    name: "Sara Khan",
    role: "Professional Padel Player",
    content: "Best indoor sports arena in Karachi. The Padel courts are world-class and the atmosphere is always energetic.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=sara"
  },
  {
    name: "Zain Ahmed",
    role: "Casual Player",
    content: "All sports in one place – clean, well maintained and energetic environment. Great for friendly matches.",
    rating: 4.5,
    image: "https://i.pravatar.cc/150?u=zain"
  },
  {
    name: "Hamza Malik",
    role: "Tournament Organizer",
    content: "Great for corporate events. The management is professional and the 24/7 availability is a game changer.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=hamza"
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon font-bold tracking-[0.3em] uppercase text-sm"
          >
            Testimonials
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black mt-4 uppercase italic"
          >
            What Players <span className="text-neon">Say</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="bg-white/5 border-white/5 h-full hover:bg-white/10 transition-all duration-300 group">
                <CardContent className="p-8 flex flex-col h-full">
                  <Quote className="w-10 h-10 text-neon/20 mb-6 group-hover:text-neon/40 transition-colors" />
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, starI) => (
                      <Star 
                        key={starI} 
                        className={`w-4 h-4 ${starI < Math.floor(item.rating) ? "fill-neon text-neon" : "text-white/20"}`} 
                      />
                    ))}
                  </div>

                  <p className="text-muted-foreground italic mb-8 flex-grow leading-relaxed">
                    "{item.content}"
                  </p>

                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-neon/20 group-hover:border-neon transition-colors">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white uppercase italic text-sm">{item.name}</h4>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">{item.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
