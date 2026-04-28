import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiAngular,
  SiVuedotjs,
  SiNodedotjs,
  SiSpring,
  SiDotnet,
  SiPhp,
  SiMysql,
  SiMongodb,
  SiPostman,
  SiJavascript,
  SiPython,
  SiGit,
  SiGithub,
  SiSelenium,
  SiFlutter,
  SiFirebase,
  SiKotlin,
} from "react-icons/si";
import { FaJava, FaMicrosoft, FaWindows, FaCloud, FaCheckCircle } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

type TechItem = { name: string; icon: IconType; color: string };

const techStack: TechItem[] = [
  { name: "Dynamics 365", icon: FaMicrosoft, color: "#0078D4" },
  { name: "Azure", icon: FaCloud, color: "#0089D6" },
  { name: "Azure DevOps", icon: FaWindows, color: "#0078D7" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Angular", icon: SiAngular, color: "#DD0031" },
  { name: "Vue.js", icon: SiVuedotjs, color: "#4FC08D" },

  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Spring", icon: SiSpring, color: "#6DB33F" },
  { name: ".NET", icon: SiDotnet, color: "#512BD4" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },

  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  { name: "Java", icon: FaJava, color: "#E76F00" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "VS Code", icon: VscVscode, color: "#007ACC" },

  { name: "GitHub", icon: SiGithub, color: "#ffffff" },
  { name: "Selenium", icon: SiSelenium, color: "#43B02A" },
  { name: "TestNG", icon: FaCheckCircle, color: "#E03C31" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "Kotlin", icon: SiKotlin, color: "#7F52FF" },
];

export function TechStack() {
  return (
    <section id="tech" className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Powered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Next-Gen Tech</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            We leverage a robust, modern stack to ensure your applications are fast, secure, and infinitely scalable.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 lg:gap-6">
          {techStack.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-panel rounded-xl p-6 flex flex-col items-center justify-center gap-4 group hover:-translate-y-2 hover:bg-card/80 transition-all duration-300 border-border/50 hover:border-primary/30"
              >
                <div
                  className="w-12 h-12 flex items-center justify-center transition-all duration-500 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_15px_rgba(var(--color),0.5)]"
                  style={{ "--color": tech.color } as React.CSSProperties}
                >
                  <Icon className="w-10 h-10" color={tech.color} />
                </div>
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
