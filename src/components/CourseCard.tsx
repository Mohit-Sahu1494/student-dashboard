"use client";

import { motion } from "framer-motion";
import * as Progress from "@radix-ui/react-progress";
import {  MoreVertical, Code2, Rocket, FileCode, Database, Cpu, Globe,  Layout, Layers, Terminal, Braces, Binary, Monitor, Smartphone,Atom, Box, Shapes, Zap} from "lucide-react";

interface CourseTileProps {
  title: string;
  progress: number;
  icon_name: string;
  gradient: string;
}

const IconMap: Record<string, any> = {
  code2: Code2,
  rocket: Rocket,
  filecode: FileCode,
  database: Database,
  cpu: Cpu,
  globe: Globe,
  layout: Layout,
  layers: Layers,
  terminal: Terminal,
  braces: Braces,
  binary: Binary,
  monitor: Monitor,
  smartphone: Smartphone,
  atom: Atom,
  box: Box,
  shapes: Shapes,
  zap: Zap,
  react: Atom,
  nextjs: Rocket,
  typescript: FileCode,
};

export function CourseTile({
  title,
  progress,
  icon_name,
  gradient,
}: CourseTileProps) {

  const renderIcon = () => {

    if (!icon_name) return "📚";
  
    const normalizedIconName = String(icon_name).toLowerCase().trim();
    const LucideIcon = IconMap[normalizedIconName];
    
    if (LucideIcon) {
      return <LucideIcon className="w-8 h-8" />;
    }
    
    return icon_name;
  };
  
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="
        relative
        h-64
        rounded-[2rem]
        overflow-hidden
        group
        cursor-pointer
        transform-gpu
      "
    >
      {/* Background Layers */}
      <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-[24px]" />
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-700`} />
      
      {/* Animated Border */}
      <div className="absolute inset-0 rounded-[2rem] border border-white/10 group-hover:border-white/20 transition-colors" />
      
      {/* Content */}
      <div className="relative z-10 p-7 h-full flex flex-col">
        
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl shadow-inner text-white">
            {renderIcon()}
          </div>

          <button className="p-2 rounded-xl hover:bg-white/10 transition-colors text-zinc-500 hover:text-white">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        {/* Course Info */}
        <div className="mt-6">
          <h3 className="text-xl font-bold text-white leading-tight tracking-tight">
            {title}
          </h3>
          <p className="text-sm text-zinc-500 mt-2 font-medium">
            Next Lesson: <span className="text-zinc-300">Architecture Patterns</span>
          </p>
        </div>

        {/* Progress Section */}
        <div className="mt-auto space-y-3">
          <div className="flex justify-between items-center text-xs font-bold tracking-wider uppercase">
            <span className="text-zinc-500">Progress</span>
            <span className="text-white bg-white/10 px-2 py-0.5 rounded-md">{progress}%</span>
          </div>

          <Progress.Root className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/[0.05]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 relative"
            >
              {/* Futuristic Shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </Progress.Root>
        </div>
      </div>

      {/* Hover Light Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    </motion.div>
  );
}