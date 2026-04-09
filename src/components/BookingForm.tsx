import { motion } from "motion/react";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Calendar as CalendarIcon, Clock, Users, Timer, Sparkles } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
  "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM",
  "09:00 PM", "10:00 PM", "11:00 PM", "12:00 AM"
];

export default function BookingForm() {
  const [date, setDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");

  return (
    <section id="booking" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-neon/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-neon font-bold tracking-[0.3em] uppercase text-sm">Reservation</span>
              <h2 className="text-4xl md:text-6xl font-black mt-4 mb-8 uppercase italic leading-none">
                Secure Your <br /> <span className="text-neon">Victory</span> Slot
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Don't wait for the weekend. Book your favorite arena anytime, 24/7. 
                Instant confirmation and premium amenities guaranteed.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: <Sparkles className="text-neon" />, title: "Premium Equipment", desc: "Top-tier gear available for rent." },
                  { icon: <Clock className="text-neon" />, title: "24/7 Access", desc: "Play whenever the mood strikes." },
                  { icon: <Users className="text-neon" />, title: "Group Discounts", desc: "Special rates for corporate & large groups." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl glass flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white uppercase italic">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass p-8 md:p-10 rounded-3xl glow-neon border-white/10"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name</Label>
                    <Input placeholder="John Doe" className="bg-white/5 border-white/10 h-12 focus:border-neon transition-all" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Phone Number</Label>
                    <Input placeholder="+92 300 0000000" className="bg-white/5 border-white/10 h-12 focus:border-neon transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Select Sport</Label>
                  <Select>
                    <SelectTrigger className="bg-white/5 border-white/10 h-12">
                      <SelectValue placeholder="Choose your arena" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-white/10">
                      <SelectItem value="cricket">Indoor Cricket</SelectItem>
                      <SelectItem value="futsal">Futsal Court</SelectItem>
                      <SelectItem value="padel">Padel Court</SelectItem>
                      <SelectItem value="badminton">Badminton</SelectItem>
                      <SelectItem value="tt">Table Tennis</SelectItem>
                      <SelectItem value="snooker">Snooker</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Select Date</Label>
                    <Popover>
                      <PopoverTrigger
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "w-full justify-start text-left font-normal bg-white/5 border-white/10 h-12 hover:bg-white/10",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-card border-white/10">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Number of Players</Label>
                    <Input type="number" placeholder="e.g. 10" className="bg-white/5 border-white/10 h-12 focus:border-neon transition-all" />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Clock className="w-3 h-3" /> Select Time Slot
                  </Label>
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                    {timeSlots.slice(0, 8).map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={cn(
                          "py-2 text-[10px] font-bold rounded-lg border transition-all",
                          selectedTime === slot 
                            ? "bg-neon text-black border-neon glow-neon" 
                            : "bg-white/5 border-white/10 text-muted-foreground hover:border-neon/50"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-neon text-black hover:bg-neon/90 font-black h-14 rounded-xl text-lg uppercase italic tracking-wider glow-neon">
                  Confirm Booking
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
