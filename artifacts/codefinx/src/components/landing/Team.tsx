import { motion } from "framer-motion";
import { Quote } from "lucide-react";

import team1 from "../../assets/images/team1.png";
import team2 from "../../assets/images/team2.png";
import team3 from "../../assets/images/team3.png";

const team = [
  {
    name: "Arun Weerasinghe",
    position: "CEO – Chief Executive Officer",
    image: team1,
    quote: "We don't just write code; we architect the digital future for forward-thinking enterprises.",
  },
  {
    name: "Nuwan Bandara",
    position: "CTO – Chief Technology Officer",
    image: team2,
    quote: "True innovation happens when elegant architecture meets relentless execution.",
  },
  {
    name: "Kasun Silva",
    position: "CFO – Chief Financial Officer",
    image: team3,
    quote: "Sustainable growth is powered by robust technology and transparent partnerships.",
  }
];

export function Team() {
  return (
    <section id="team" className="py-24 relative overflow-hidden">
      <div className="absolute left-1/4 bottom-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Leadership <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Team</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            The visionaries driving our pursuit of digital excellence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-48 h-48 mb-8">
                {/* Glowing ring behind image */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-accent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
                
                {/* Avatar wrapper */}
                <div className="absolute inset-0 rounded-full p-1 bg-gradient-to-b from-border to-transparent group-hover:from-primary group-hover:to-accent transition-colors duration-500 z-10">
                  <div className="w-full h-full rounded-full overflow-hidden bg-background">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter grayscale-[20%] group-hover:grayscale-0"
                    />
                  </div>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{member.name}</h3>
              <p className="text-sm font-medium text-accent tracking-widest uppercase mb-6">{member.position}</p>
              
              <div className="relative">
                <Quote className="w-8 h-8 text-primary/20 absolute -top-4 -left-4 -z-10" />
                <p className="text-muted-foreground italic leading-relaxed">"{member.quote}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
