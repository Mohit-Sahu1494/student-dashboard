"use client";
import { motion } from "framer-motion";
import { Flame, ArrowRight } from "lucide-react";
import * as Progress from "@radix-ui/react-progress";

export function HeroTile() {
  return (
    <div className="relative rounded-[2.5rem] overflow-hidden group transform-gpu">
      {/* Premium Glass Background */}
      <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-[24px]" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10" />
      
      {/* Animated Border Glow */}
      <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 group-hover:border-white/20 transition-colors duration-700" />
      <motion.div 
        className="absolute inset-[-1px] rounded-[2.5rem] border border-transparent"
        animate={{ 
          borderColor: ["rgba(168,85,247,0)", "rgba(168,85,247,0.3)", "rgba(168,85,247,0)"] 
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 p-8 lg:p-12 flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
           
            <h1 className="text-4xl lg:text-5xl font-bold mt-4 tracking-tight leading-[1.1]">
             Welcome Back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
              Mohit
              </span> <br />
              
            </h1>
            <p className="text-zinc-400 text-lg mt-6 max-w-lg leading-relaxed">
              Your personalized learning path is ready. You've completed 65% of your weekly goals. Keep the momentum going!
            </p>
          </motion.div>

          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 text-md rounded-2xl bg-white text-black font-bold flex items-center gap-2 group/btn shadow-[0_20px_40px_rgba(255,255,255,0.1)] transition-all"
            >
              Continue Course
              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 text-md rounded-2xl bg-white/5 border border-white/10 text-white font-bold transition-all"
            >
              View Schedule
            </motion.button>
          </div>
        </div>

        {/* Floating Stats Widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full lg:w-[400px] space-y-4"
        >
          <div className="p-6 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-xl relative overflow-hidden group/card">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity" />
            <div className="flex items-center gap-5 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center">
                <Flame className="w-8 h-8 text-orange-500" fill="currentColor" />
              </div>
              <div>
                <p className="text-zinc-500 text-sm font-medium">Current Streak</p>
                <h3 className="text-3xl font-bold">15 Days</h3>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-xl relative overflow-hidden group/card">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity" />
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-zinc-500 text-sm font-medium">Daily Goal</p>
                  <h3 className="text-xl font-bold">2/3 Lessons</h3>
                </div>
                <span className="text-purple-400 font-bold">66%</span>
              </div>
              <Progress.Root className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "66%" }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"
                />
              </Progress.Root>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
    </div>
  );
}
