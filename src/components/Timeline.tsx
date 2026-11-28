import { motion } from "framer-motion";
import { Calendar, Users, Code, FileCheck, Trophy, Sparkles, Presentation } from "lucide-react";

const timelineEvents = [
  {
    date: "Dec 1, 2026 • 11:59 PM",
    title: "Registration Closes",
    description: "Final deadline for team submissions and verification across colleges.",
    icon: Calendar,
  },
  {
    date: "Dec 2, 2026 • 05:00 PM",
    title: "Shortlisted Teams Announced",
    description: "Top selected squads announced on dashboard with Slack/Discord access.",
    icon: Users,
  },
  {
    date: "Dec 3, 2026 • 06:00 PM",
    title: "Problem Statements Revealed",
    description: "Industry challenge tracks unlocked: Agentic AI, HealthTech, FinTech & Robotics.",
    icon: FileCheck,
  },
  {
    date: "Dec 4, 2026 • 10:00 AM",
    title: "Hackathon Kickoff & Coding Begins",
    description: "Opening ceremony, mentor orientation, and official clock start for 10 hours of innovation.",
    icon: Code,
  },
  {
    date: "Dec 4, 2026 • 02:00 PM",
    title: "Mid-Way Mentor Checkpoint",
    description: "1-on-1 architecture review & feedback sessions with AI industry mentors.",
    icon: Sparkles,
  },
  {
    date: "Dec 4, 2026 • 06:00 PM",
    title: "Final Pitch & Live Demos",
    description: "Teams pitch live prototypes to our panel of judges and sponsors.",
    icon: Presentation,
  },
  {
    date: "Dec 4, 2026 • 08:00 PM",
    title: "Grand Finale & Awards",
    description: "Celebration, cash prize distribution, certificates, and closing keynote.",
    icon: Trophy,
  },
];

const Timeline = () => {
  return (
    <section id="timeline" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Event <span className="text-gradient">Timeline</span>
          </h2>
          <p className="section-subtitle">
            Mark your calendars! Here's everything you need to know about the schedule.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary" />

          {timelineEvents.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline Dot */}
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-card border-2 border-primary flex items-center justify-center z-10"
                style={{
                  boxShadow: "0 0 20px hsl(var(--neon-cyan) / 0.5)",
                }}
              >
                <event.icon className="w-5 h-5 text-primary" />
              </motion.div>

              {/* Content Card */}
              <div
                className={`ml-16 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glow-card p-6"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-display tracking-wider mb-3">
                    {event.date}
                  </span>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {event.description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
