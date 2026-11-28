import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { sounds } from "@/utils/sounds";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Prizes", href: "#prizes" },
  { name: "Timeline", href: "#timeline" },
  { name: "Sponsors", href: "#sponsors" },
  { name: "Team", href: "#team" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(sounds.enabled);

  useEffect(() => {
    setSoundEnabled(sounds.enabled);
  }, []);

  const toggleSound = () => {
    const newState = sounds.toggleSound();
    setSoundEnabled(newState);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <motion.a
            href="#home"
            className="font-display text-lg md:text-xl font-bold text-primary glow-text tracking-wider"
            whileHover={{ scale: 1.05 }}
          >
            MEGA AI HACKATHON
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                onMouseEnter={() => sounds.playHover()}
                onClick={() => sounds.playClick()}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
                whileHover={{ scale: 1.1 }}
              >
                {item.name}
              </motion.a>
            ))}

            {/* Sound Toggle Button */}
            <motion.button
              onClick={toggleSound}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={soundEnabled ? "Mute Cyber FX" : "Unmute Cyber FX"}
              className="p-2 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </motion.button>

            <motion.a
              href="#register"
              onMouseEnter={() => sounds.playHover()}
              onClick={() => sounds.playClick()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="neon-button text-sm py-2 px-4"
            >
              Register Now
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleSound}
              className="p-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
              title={soundEnabled ? "Mute Cyber FX" : "Unmute Cyber FX"}
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
            <button
              className="text-foreground p-1.5 focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-border"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a
              href="#register"
              className="block mt-4 neon-button text-center text-sm py-2"
              onClick={() => setIsOpen(false)}
            >
              Register Now
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
