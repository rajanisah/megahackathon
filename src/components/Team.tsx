import { motion } from "framer-motion";
import { Linkedin, Github, Instagram, User } from "lucide-react";
import developerImg from "../assets/developer-square.png";

const team = [
  {
    name: "Rajani Sah",
    role: "Lead Developer",
    image: developerImg,
    imagePosition: "object-[center_15%]",
    social: {
      linkedin: "#",
      github: "https://github.com/rajanisah/",
      instagram: "#",
    },
  },
  {
    name: "",
    role: "Lead Organizer",
    image: null,
    imagePosition: "object-center",
    social: {
      linkedin: "#",
      github: "#",
      instagram: "#",
    },
  },
  {
    name: "",
    role: "Technical Head",
    image: null,
    imagePosition: "object-center",
    social: {
      linkedin: "#",
      github: "#",
      instagram: "#",
    },
  },
  {
    name: "",
    role: "Operations Lead",
    image: null,
    imagePosition: "object-center",
    social: {
      linkedin: "#",
      github: "#",
      instagram: "#",
    },
  },
  {
    name: "",
    role: "Marketing Head",
    image: null,
    imagePosition: "object-center",
    social: {
      linkedin: "#",
      github: "#",
      instagram: "#",
    },
  },
];

const Team = () => {
  return (
    <section id="team" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Our <span className="text-gradient">Team</span>
          </h2>
          <p className="section-subtitle">
            Meet the passionate individuals behind Mega AI Hackathon who work tirelessly to make this event a success.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.role + index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="glow-card p-6 text-center group flex flex-col justify-between"
            >
              <div>
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2 border-primary/50 flex items-center justify-center bg-muted/30"
                  style={{
                    boxShadow: "0 0 20px hsl(var(--neon-cyan) / 0.3)",
                  }}
                >
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name || member.role}
                      className={`w-full h-full object-cover ${member.imagePosition || "object-center"}`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted/50 text-muted-foreground/50">
                      <User className="w-16 h-16 text-primary/40" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>

                {member.name ? (
                  <>
                    <h3 className="font-display text-xl font-bold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-primary text-sm font-display tracking-wider mb-4">
                      {member.role}
                    </p>
                  </>
                ) : (
                  <h3 className="font-display text-lg font-bold text-primary tracking-wider mb-4 mt-2">
                    {member.role}
                  </h3>
                )}
              </div>

              <div className="flex justify-center gap-3 mt-auto pt-2 min-h-[40px]">
                {[
                  { icon: Linkedin, href: member.social.linkedin },
                  { icon: Github, href: member.social.github },
                  { icon: Instagram, href: member.social.instagram },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href || "#"}
                    target={social.href && social.href !== "#" ? "_blank" : undefined}
                    rel="noreferrer"
                    whileHover={{ scale: 1.2, y: -3 }}
                    className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
