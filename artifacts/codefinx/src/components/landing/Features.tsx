import { motion } from "framer-motion";
import { Lightbulb, Target, RotateCcw, Zap, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "Vision-Driven Development",
    description: "Aligning technology strategy perfectly with your long-term business goals.",
    icon: Lightbulb,
  },
  {
    title: "Purpose-Built Solutions",
    description: "Custom architectures designed specifically for your unique operational needs.",
    icon: Target,
  },
  {
    title: "Legacy System Revamp",
    description: "Modernizing outdated infrastructure without disrupting your core business.",
    icon: RotateCcw,
  },
  {
    title: "Agile & Scalable Tech",
    description: "Flexible, cloud-native foundations that grow seamlessly with your enterprise.",
    icon: Zap,
  },
  {
    title: "Future Forward Thinking",
    description: "Integrating next-gen tech to keep you ahead of the digital curve.",
    icon: Rocket,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

export function Features() {
  return (
    <section className="py-24 relative z-20 -mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={index} variants={item}>
                <Card className="glass-panel border-card-border hover:border-primary/50 transition-all duration-300 h-full group hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(248,196,71,0.1)]">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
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
