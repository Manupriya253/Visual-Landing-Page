import { motion } from "framer-motion";
import { 
  Code2, 
  Cloud, 
  Layout, 
  Network, 
  Cog, 
  Lightbulb, 
  Briefcase, 
  Smartphone, 
  ShieldCheck 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  { title: "Custom Software", description: "Bespoke applications engineered from scratch to perfectly fit your enterprise needs.", icon: Code2 },
  { title: "Cloud Transformation", description: "Seamless migration and cloud-native development for unparalleled scalability.", icon: Cloud },
  { title: "UI/UX Design", description: "Intuitive, high-conversion interfaces that captivate users and drive engagement.", icon: Layout },
  { title: "System Integration", description: "Connecting disparate platforms into a unified, high-performance digital ecosystem.", icon: Network },
  { title: "Automation Solutions", description: "Streamlining complex workflows with intelligent RPA and custom scripts.", icon: Cog },
  { title: "Tech Strategy", description: "Forward-looking technology roadmaps aligned with long-term business objectives.", icon: Lightbulb },
  { title: "Business Consulting", description: "Strategic advisory to navigate digital disruption and optimize operations.", icon: Briefcase },
  { title: "Mobility", description: "Powerful native and cross-platform mobile experiences for modern users.", icon: Smartphone },
  { title: "Quality Assurance", description: "Rigorous automated and manual testing to ensure flawless deployment.", icon: ShieldCheck },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-background/50">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            End-to-end digital capabilities designed to accelerate your growth and dominate your market.
          </motion.p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={index} variants={item}>
                <Card className="glass-panel border-card-border hover:border-primary/50 transition-all duration-500 h-full group overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <CardContent className="p-8 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg group-hover:shadow-[0_0_20px_rgba(248,196,71,0.3)]">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
