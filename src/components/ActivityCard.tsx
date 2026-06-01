"use client";

import { motion } from "framer-motion";
import { TrendingUp, Info } from "lucide-react";

const activityData = [
  { day: "M", hours: 2.5 },
  { day: "T", hours: 3.2 },
  { day: "W", hours: 1.8 },
  { day: "T", hours: 4.5 },
  { day: "F", hours: 3.8 },
  { day: "S", hours: 5.2 },
  { day: "S", hours: 2.9 },
];

const maxHours = Math.max(...activityData.map((d) => d.hours));

export function ActivityTile() {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="
        relative
        h-full
        min-h-[450px]
        rounded-[2.5rem]
        overflow-hidden
        group
        transform-gpu
      "
    >
      {/* Background with organic glow */}
      <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-[24px]" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] -ml-32 -mb-32" />
      <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 group-hover:border-white/20 transition-colors" />

      {/* Content */}
      <div className="relative z-10 p-8 h-full flex flex-col">

        {/* Header - Human Centric */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Your Progress
              </h3>
              <div className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[10px] font-bold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Active
              </div>
            </div>
            <p className="text-sm text-zinc-500 font-medium">
              You've been most productive on <span className="text-white">Saturday</span>.
            </p>
          </div>

          <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-colors">
            <Info className="w-5 h-5" />
          </button>
        </div>

        {/* Chart Container - Fixed Height for Bars */}
        <div className="flex-1 flex items-end justify-between gap-4 lg:gap-6 px-2 h-48">
          {activityData.map((item, index) => {
            const height = (item.hours / maxHours) * 100;

            return (
              <div
                key={index}
                className="flex flex-col items-center flex-1 group/bar h-full justify-end"
              >
                <div className="relative w-full h-full flex flex-col items-center justify-end">
                  {/* Tooltip */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: -5 }}
                    className="absolute -top-12 bg-white text-black text-[10px] font-bold px-2 py-1.5 rounded-lg pointer-events-none z-20 shadow-2xl"
                  >
                    {item.hours}h
                  </motion.div>

                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{
                      duration: 1.2,
                      delay: index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="
                      w-full
                      max-w-[42px]
                      min-h-[8px]
                      rounded-full
                      relative
                      overflow-hidden
                      bg-white/[0.05]
                      group-hover/bar:bg-white/[0.1]
                      transition-colors
                      shadow-[0_10px_20px_rgba(0,0,0,0.3)]
                    "
                  >
                    <motion.div 
                      className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-purple-500 via-blue-500 to-cyan-400 rounded-full"
                      style={{ height: '100%' }}
                    />
                    {/* Shimmer */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-transparent via-white/30 to-transparent"
                      animate={{
                        y: ["-100%", "200%"],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.2,
                        ease: "linear",
                      }}
                    />
                  </motion.div>
                </div>

                <span className="text-[10px] font-bold text-zinc-500 mt-5 group-hover/bar:text-white transition-colors uppercase tracking-widest">
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>

        {/* Human Touch - Encouragement */}
        <div className="mt-10 p-5 rounded-[1.5rem] bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-white/5">
          <p className="text-xs text-zinc-400 leading-relaxed font-medium">
            <span className="text-purple-400 font-bold">Pro Tip:</span> Deep work sessions between 9 AM and 11 AM seem to be your sweet spot! 💡
          </p>
        </div>
      </div>
    </motion.div>
  );
}
