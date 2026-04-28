import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

import imranImg from "../../assets/images/team-imran.png";
import hasiniImg from "../../assets/images/team-hasini.png";
import vimukthiImg from "../../assets/images/team-vimukthi.png";
import shehaniImg from "../../assets/images/team-shehani.png";

const members = [
  {
    name: "Imran Yusuf",
    role: "Engineering Manager",
    image: imranImg,
  },
  {
    name: "Hasini Senanayake",
    role: "Product Manager (PM)",
    image: hasiniImg,
  },
  {
    name: "Vimukthi Ranasinghe",
    role: "Technical Program Manager (TPM)",
    image: vimukthiImg,
  },
  {
    name: "Shehani Fernando",
    role: "UX/UI Design Lead",
    image: shehaniImg,
  },
];

export function TeamMembers() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute right-1/4 top-1/3 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Team
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            The talented people building, shipping, and shaping every Codefinx product.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group glass-panel rounded-2xl p-6 border-border/50 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:bg-card/70"
            >
              <div className="relative mx-auto w-40 h-40 mb-6">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/30 to-accent/30 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />
                <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-b from-border to-transparent group-hover:from-primary group-hover:to-accent transition-colors duration-500">
                  <div className="w-full h-full rounded-full overflow-hidden bg-background">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter grayscale-[15%] group-hover:grayscale-0"
                    />
                  </div>
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-accent tracking-widest uppercase mb-5">
                  {member.role}
                </p>

                <div className="flex justify-center gap-3">
                  <a
                    href="#"
                    aria-label={`${member.name} on LinkedIn`}
                    className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_15px_rgba(0,255,255,0.4)] transition-all duration-300"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    aria-label={`Email ${member.name}`}
                    className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_15px_rgba(0,255,255,0.4)] transition-all duration-300"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
