"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, BookOpen, BarChart3, Calendar, Settings } from "lucide-react";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Courses", icon: BookOpen, active: false },
  { name: "Analytics", icon: BarChart3, active: false },
  { name: "Calendar", icon: Calendar, active: false },
  { name: "Settings", icon: Settings, active: false },
];

export function MobileNav() {
  return (
    <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-auto px-4">
      <motion.nav
        initial={{ y: 100, opacity: 0, scale: 0.8 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.2 
        }}
        className="
          flex items-center gap-1 p-2
          bg-black/40 backdrop-blur-2xl
          border border-white/10
          rounded-[2rem]
          shadow-[0_20px_50px_rgba(0,0,0,0.5)]
          relative
          transform-gpu
        "
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.name}
              whileTap={{ scale: 0.85 }}
              className={`
                relative flex items-center justify-center w-12 h-12 rounded-full transition-colors
                ${item.active ? "text-white" : "text-zinc-400"}
              `}
            >
              <AnimatePresence>
                {item.active && (
                  <motion.div
                    layoutId="mobileActiveIndicator"
                    className="absolute inset-0 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    style={{ zIndex: 0 }}
                  >
                    <motion.div 
                      className="absolute inset-0 bg-white/20 rounded-full blur-sm"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              
              <Icon className="w-5 h-5 relative z-10" />
              
              {item.active && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 text-[10px] font-bold text-white pointer-events-none whitespace-nowrap uppercase tracking-widest"
                >
                  {item.name}
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </motion.nav>
    </div>
  );
}
