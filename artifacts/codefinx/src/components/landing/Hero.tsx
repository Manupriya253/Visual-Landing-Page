import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "../../assets/images/hero-bg.png";
import { ArrowRight, Terminal } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
        <img
          src={heroBg}
          alt="Futuristic tech background"
          className="w-full h-full object-cover opacity-60 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-grid-pattern opacity-20 z-10" />
      </div>

      <div className="container relative z-20 px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium backdrop-blur-md"
        >
          <Terminal size={16} className="text-primary" />
          <span>Forward-Thinking Digital Studio</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl text-transparent bg-clip-text bg-gradient-to-b from-white via-[#EDEDF2] to-[#B8B6BD] drop-shadow-[0_2px_24px_rgba(0,0,0,0.4)]"
        >
          Codefinx – Where Ideas Reignite into{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#F8E5A8] via-[#E5B649] to-[#A8782A] drop-shadow-[0_0_18px_rgba(248,196,71,0.35)]">
            Digital Reality
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-[#D6CFBE]/85 mb-10 max-w-2xl leading-relaxed"
        >
          Innovative solutions built from the ground up to power your digital transformation. We blend cutting-edge tech with trusted enterprise partnership.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 rounded-full text-base shadow-[0_0_20px_rgba(248,196,71,0.4)] hover:shadow-[0_0_30px_rgba(248,196,71,0.6)] transition-all duration-300 group">
            <a href="#contact">
              Get Started
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 px-8 rounded-full text-base border-border hover:bg-white/5 hover:text-white transition-all glass-panel">
            <a href="#services">View Services</a>
          </Button>
        </motion.div>
      </div>

      {/* Decorative glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] z-0 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] z-0 pointer-events-none" />
    </section>
  );
}
