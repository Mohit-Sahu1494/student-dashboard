"use client"
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Trophy, Clock, Award, Bell, Search } from "lucide-react";
import {Sidebar} from "@/components/Sidebar";
import {HeroTile} from "@/components/HeroCard";
import { CourseTile } from "@/components/CourseCard";
import {ActivityTile} from "@/components/ActivityCard";
import { MobileNav } from "@/components/MobileNav";
import { SkeletonHero, SkeletonTile } from "@/components/SkeletonLoader";
import { supabase } from "@/lib/supabase";

interface Course {
  id: number;
  title: string;
  progress: number;
  icon_name: string;
  gradient: string;
}


const stats = [
  { label: "Total Courses", value: "24", icon: BookOpen, color: "from-purple-500 to-pink-500" },
  { label: "Hours Learned", value: "342", icon: Clock, color: "from-blue-500 to-cyan-500" },
  { label: "Certificates Earned", value: "12", icon: Award, color: "from-cyan-500 to-teal-500" },
  { label: "Current Rank", value: "#247", icon: Trophy, color: "from-violet-500 to-purple-500" },
];

export default function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    async function fetchCourses() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("course")
          .select("*")
          .order("id", { ascending: true });

        if (error) throw error;
        if (data) setCourses(data);
        console.log("Fetched courses:", data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    }

    fetchCourses();
  }, []);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    setScrolled(scrollTop > 20);
  };

  return (
    <div className="dark size-full bg-[#030303] text-foreground overflow-hidden relative font-sans selection:bg-purple-500/30">
      {/* Noise Texture */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none z-[100] transform-gpu" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {/* Futuristic Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            x: [0, 50, 0], 
            y: [0, -30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[80px] transform-gpu" 
        />
        <motion.div 
          animate={{ 
            x: [0, -40, 0], 
            y: [0, 60, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[100px] transform-gpu" 
        />
      </div>

      <div className="size-full flex relative z-10">
        <Sidebar />

        <div className="flex-1 flex flex-col min-w-0 h-screen relative">
          {/* Sticky Header with White Shadow on Scroll */}
          <header className={`
            sticky top-0 z-40 w-full px-6 py-4 flex items-center justify-between transition-all duration-300
            ${scrolled ? "bg-black/40 backdrop-blur-xl shadow-[0_4px_30px_rgba(255,255,255,0.05)] border-b border-white/5" : "bg-transparent"}
          `}>
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-4 py-2 w-full max-w-md group">
              <Search className="w-4 h-4 text-zinc-500 group-hover:text-purple-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Search your journey..." 
                className="bg-transparent border-none outline-none text-sm w-full text-zinc-300 placeholder:text-zinc-600 font-medium"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="relative w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                <Bell className="w-5 h-5" />
                <span className="absolute top-3 right-3 w-2 h-2 bg-purple-500 rounded-full border-2 border-black" />
              </button>
              <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-white/5">
                <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                  <span className="text-[10px] font-bold">15</span>
                </div>
                <span className="text-xs font-bold text-zinc-300">STREAK</span>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main 
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto scroll-smooth scrollbar-none p-4 sm:p-6 lg:p-10 pb-32 lg:pb-10 transform-gpu"
          >
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="max-w-[1600px] mx-auto space-y-10"
                >
                  <SkeletonHero />
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {[1, 2, 3, 4].map(i => <SkeletonTile key={i} />)}
                    </div>
                    <div className="col-span-12 lg:col-span-4">
                      <div className="h-full min-h-[450px] bg-white/[0.02] rounded-[2.5rem] border border-white/[0.05] animate-pulse" />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="content"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-[1600px] mx-auto space-y-10"
                >
                  <div className="grid grid-cols-12 gap-8">
                    <motion.div className="col-span-12">
                      <HeroTile />
                    </motion.div>

                    <div className="col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {courses.map((course, index) => (
                        <motion.div
                          key={course.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                          <CourseTile {...course} />
                        </motion.div>
                      ))}
                    </div>

                    <motion.div 
                      className="col-span-12 lg:col-span-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                    >
                      <ActivityTile />
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                        className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/[0.05] backdrop-blur-xl group hover:bg-white/[0.04] transition-all duration-300"
                      >
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} p-[1px] mb-6`}>
                          <div className="w-full h-full rounded-2xl bg-black flex items-center justify-center">
                            <stat.icon className="w-7 h-7 text-white" />
                          </div>
                        </div>
                        <h4 className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{stat.label}</h4>
                        <p className="text-3xl font-bold mt-2 tracking-tighter">{stat.value}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>

      <MobileNav />
    </div>
  );
}
