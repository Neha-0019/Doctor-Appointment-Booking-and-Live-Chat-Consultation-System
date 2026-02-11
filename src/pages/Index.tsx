import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Calendar, MessageCircle, Shield, Users, Clock } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  { icon: Calendar, title: "Easy Booking", desc: "Schedule appointments with top doctors in just a few clicks." },
  { icon: MessageCircle, title: "Live Chat", desc: "Consult with your doctor through real-time messaging." },
  { icon: Shield, title: "Secure & Private", desc: "Your health data is encrypted and fully protected." },
  { icon: Users, title: "Expert Doctors", desc: "Access a network of verified healthcare professionals." },
  { icon: Clock, title: "24/7 Access", desc: "Book and chat anytime, anywhere, on any device." },
  { icon: Heart, title: "Patient Care", desc: "Personalized healthcare experience for every patient." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background" />
        </div>
        <div className="container mx-auto px-4 pt-20 pb-28 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-6 tracking-wide uppercase">
              Trusted Healthcare Platform
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
              Your Health, <span className="text-gradient-hero">Our Priority</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-lg mx-auto">
              Book appointments with expert doctors and consult via live chat — all from the comfort of your home.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/patient-dashboard">
                <Button size="lg" className="bg-gradient-hero text-primary-foreground hover:opacity-90 px-8 font-semibold">
                  Book Appointment
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline" className="px-8 font-semibold">
                  Create Account
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl font-bold text-foreground">Why Choose MediConnect?</h2>
            <p className="mt-3 text-muted-foreground max-w-md mx-auto">
              Everything you need for a seamless healthcare experience.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                className="bg-card rounded-xl border border-border p-6 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="h-11 w-11 rounded-lg bg-gradient-hero flex items-center justify-center mb-4">
                  <f.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-7 w-7 rounded-md bg-gradient-hero flex items-center justify-center">
              <Heart className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground">MediConnect</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 MediConnect. Doctor Appointment Booking & Live Chat Consultation System.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
