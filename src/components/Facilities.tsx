import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Trophy, 
  Target, 
  Zap, 
  Users, 
  Calendar, 
  Clock,
  Dribbble,
  CircleDot,
  Gamepad2,
  Table as TableIcon
} from "lucide-react";

const facilities = [
  {
    name: "Indoor Cricket",
    icon: <CircleDot className="w-8 h-8" />,
    description: "Professional grade nets and turf for the ultimate cricket experience.",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2067&auto=format&fit=crop",
    color: "from-blue-500/20 to-transparent"
  },
  {
    name: "Futsal Court",
    icon: <Dribbble className="w-8 h-8" />,
    description: "High-intensity 5-a-side football on premium synthetic grass.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2093&auto=format&fit=crop",
    color: "from-green-500/20 to-transparent"
  },
  {
    name: "Padel Court",
    icon: <Target className="w-8 h-8" />,
    description: "The fastest growing sport in the world, now in Karachi.",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop",
    color: "from-neon/20 to-transparent"
  },
  {
    name: "Badminton",
    icon: <Zap className="w-8 h-8" />,
    description: "Olympic standard courts with perfect lighting and grip.",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop", // Placeholder
    color: "from-purple-500/20 to-transparent"
  },
  {
    name: "Table Tennis",
    icon: <TableIcon className="w-8 h-8" />,
    description: "Professional tables for casual fun or serious competition.",
    image: "https://images.unsplash.com/photo-1534158914592-062992fbe900?q=80&w=2099&auto=format&fit=crop",
    color: "from-orange-500/20 to-transparent"
  },
  {
    name: "Snooker",
    icon: <Gamepad2 className="w-8 h-8" />,
    description: "Premium tables in a relaxed, air-conditioned environment.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2070&auto=format&fit=crop",
    color: "from-red-500/20 to-transparent"
  }
];

export default function Facilities() {
  return (
    <section id="facilities" className="py-24 bg-background relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-neon/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neon font-bold tracking-[0.3em] uppercase text-sm"
          >
            World Class Facilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black mt-4 uppercase italic"
          >
            Choose Your <span className="text-neon">Arena</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="group relative overflow-hidden border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-500 h-full cursor-pointer">
                <div className="absolute inset-0 z-0">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${item.color}`} />
                </div>
                
                <CardContent className="relative z-10 p-8 flex flex-col h-full">
                  <div className="mb-6 p-4 w-fit rounded-2xl glass text-neon group-hover:scale-110 group-hover:glow-neon transition-all duration-500">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-black mb-3 uppercase italic tracking-tight group-hover:text-neon transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">
                    {item.description}
                  </p>
                  
                  <div className="mt-auto pt-8 flex items-center text-xs font-bold tracking-widest uppercase text-neon opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    Explore Facility <Zap className="ml-2 w-3 h-3 fill-neon" />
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
