import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";

import app1 from "../../assets/images/app1.png";
import app2 from "../../assets/images/app2.png";
import iot1 from "../../assets/images/iot1.png";
import iot2 from "../../assets/images/iot2.png";
import web1 from "../../assets/images/web1.png";
import web2 from "../../assets/images/web2.png";

type Category = "All" | "Apps" | "IoT" | "Web";

const projects = [
  {
    id: 1,
    title: "FinMatrix Mobile",
    category: "Apps",
    image: app2,
    shortDesc: "Next-gen fintech mobile application.",
    fullDesc: "FinMatrix is a dark-themed, ultra-secure mobile banking application designed for a leading financial institution. It features real-time trading charts, biometric authentication, and a futuristic glassmorphic UI.",
    tech: ["Flutter", "Firebase", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "NovaHealth Patient Portal",
    category: "Apps",
    image: app1,
    shortDesc: "Secure health data visualization app.",
    fullDesc: "A sleek, responsive mobile application for patients to monitor their vitals, book appointments, and securely communicate with healthcare providers. Built with performance and security at its core.",
    tech: ["React Native", "Azure", ".NET Core"],
  },
  {
    id: 3,
    title: "SmartCity Grid",
    category: "IoT",
    image: iot1,
    shortDesc: "IoT dashboard for urban infrastructure.",
    fullDesc: "A centralized dashboard monitoring smart city sensors, traffic lights, and energy grid consumption in real-time. Features predictive analytics powered by edge computing.",
    tech: ["Vue.js", "Python", "AWS IoT", "InfluxDB"],
  },
  {
    id: 4,
    title: "AeroSense Industrial",
    category: "IoT",
    image: iot2,
    shortDesc: "Factory floor sensor monitoring system.",
    fullDesc: "An industrial IoT solution providing real-time oversight of manufacturing equipment. Predicts maintenance needs before failures occur, saving millions in downtime.",
    tech: ["Angular", "Java Spring", "Kafka", "MQTT"],
  },
  {
    id: 5,
    title: "Nexus Enterprise SaaS",
    category: "Web",
    image: web1,
    shortDesc: "Comprehensive business management suite.",
    fullDesc: "A robust SaaS platform for enterprise resource planning. Features complex data tables, dynamic reporting, and role-based access control wrapped in a premium dark theme.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    id: 6,
    title: "DataStream Analytics",
    category: "Web",
    image: web2,
    shortDesc: "High-performance data analytics platform.",
    fullDesc: "A web-based analytics engine that processes millions of data points per second, rendering them into beautiful, glowing visualizations for executive decision-making.",
    tech: ["React", "D3.js", "Python", "ClickHouse"],
  },
];

export function Portfolio() {
  const [filter, setFilter] = useState<Category>("All");

  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 relative bg-background/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Projects</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            A glimpse into the robust digital realities we've built for our partners.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-12">
          {(["All", "Apps", "IoT", "Web"] as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat 
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(248,196,71,0.4)]" 
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Dialog>
                  <DialogTrigger asChild>
                    <Card className="glass-panel border-card-border overflow-hidden cursor-pointer group hover:border-primary/50 transition-all duration-500 h-full">
                      <div className="relative h-64 overflow-hidden">
                        <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-background/80 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                          <ExternalLink className="w-5 h-5 text-primary" />
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider">{project.category}</div>
                        <h3 className="font-bold text-xl mb-2 text-foreground">{project.title}</h3>
                        <p className="text-muted-foreground text-sm">{project.shortDesc}</p>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  
                  <DialogContent className="max-w-3xl glass-panel border-border bg-background/95 backdrop-blur-xl p-0 overflow-hidden">
                    <div className="h-80 w-full relative">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                    </div>
                    <div className="p-8 -mt-20 relative z-10">
                      <div className="flex justify-between items-end mb-6">
                        <div>
                          <div className="text-sm font-semibold text-primary mb-1 uppercase tracking-wider">{project.category}</div>
                          <h2 className="text-3xl font-bold">{project.title}</h2>
                        </div>
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(248,196,71,0.3)]">
                          View Live
                        </Button>
                      </div>
                      <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                        {project.fullDesc}
                      </p>
                      <div>
                        <h4 className="font-semibold text-foreground mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t, i) => (
                            <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border/50">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
