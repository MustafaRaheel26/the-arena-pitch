import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-neon font-bold tracking-[0.3em] uppercase text-sm">Get In Touch</span>
            <h2 className="text-4xl md:text-6xl font-black mt-4 mb-8 uppercase italic leading-none">
              Visit The <span className="text-neon">Arena</span>
            </h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center shrink-0 text-neon">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase italic mb-1">Our Location</h4>
                  <p className="text-muted-foreground">The Arena X, Karachi, Pakistan</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center shrink-0 text-neon">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase italic mb-1">Call Us</h4>
                  <p className="text-muted-foreground">+92 339 0390069</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center shrink-0 text-neon">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase italic mb-1">Open Hours</h4>
                  <p className="text-muted-foreground">Open 24 Hours, 7 Days a Week</p>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="w-full h-[300px] rounded-3xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-500">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3618.254561008187!2d67.11505708!3d24.92339651!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb339007d667503%3A0x988ef6d758674eae!2sThe%20Arena%20X!5e0!3m2!1sen!2s!4v1775770739004!5m2!1sen!2s"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-3xl border-white/10"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name</Label>
                <Input placeholder="Enter your name" className="bg-white/5 border-white/10 h-14 focus:border-neon transition-all" />
              </div>
              
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email Address</Label>
                <Input type="email" placeholder="email@example.com" className="bg-white/5 border-white/10 h-14 focus:border-neon transition-all" />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Your Message</Label>
                <Textarea placeholder="How can we help you?" className="bg-white/5 border-white/10 min-h-[150px] focus:border-neon transition-all" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button className="bg-neon text-black hover:bg-neon/90 font-black h-14 rounded-xl text-lg uppercase italic tracking-wider glow-neon">
                  <Send className="w-5 h-5 mr-2" /> Send Message
                </Button>
                <Button variant="outline" className="border-green-500/50 text-green-500 hover:bg-green-500/10 font-black h-14 rounded-xl text-lg uppercase italic tracking-wider">
                  <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
