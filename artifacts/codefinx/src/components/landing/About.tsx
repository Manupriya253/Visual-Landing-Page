import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import aboutIll from "../../assets/images/about-ill.png";

export function About() {
  const points = [
    "Custom-built applications tailored to your business vision",
    "Scalable modern applications from idea to execution",
    "Collaborative partnership focused on innovation and transparency"
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Transforming Ideas into <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Scalable Digital Solutions</span>
            </h2>
            
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              At CodeFinx, we turn visionary concepts into robust, future-ready software. We combine deep technical expertise with a profound understanding of business dynamics to engineer platforms that don't just work today, but lead the market tomorrow.
            </p>

            <ul className="space-y-4 mb-10">
              {points.map((point, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/90 font-medium">{point}</span>
                </motion.li>
              ))}
            </ul>

            <div className="inline-flex items-center gap-4 border-l-4 border-primary pl-6 py-2">
              <div className="text-3xl font-bold text-white">10+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Years of<br/>Excellence</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden glass-panel border-primary/20 p-2 neon-glow">
              <img 
                src={aboutIll} 
                alt="Digital Transformation" 
                className="w-full h-auto rounded-xl object-cover mix-blend-lighten"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
