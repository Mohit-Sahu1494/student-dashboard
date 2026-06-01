 "use client"
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, BookOpen, BarChart3, Calendar, Settings, ChevronLeft, ChevronRight, LogOut, Bell } from "lucide-react";
import { useState } from "react";

const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "Courses", icon: BookOpen, active: false },
    { name: "Analytics", icon: BarChart3, active: false },
    { name: "Calendar", icon: Calendar, active: false },
    { name: "Settings", icon: Settings, active: false },
];

export function Sidebar() {
    const [collapsed, setCollapsed] = useState(false)
    return (
        <motion.aside
            animate={{ width: collapsed ? 100 : 300 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="bg-black/40 border-r border-white/5 h-screen backdrop-blur-[24px] relative overflow-hidden hidden lg:flex flex-col transform-gpu"
        >
            {/* Logo Section */}
            <div className="p-8 flex justify-between items-center">
                <AnimatePresence mode="wait">
                    {!collapsed && (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="flex items-center gap-4"
                        >
                            <div className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-2xl blur-md opacity-50 group-hover:opacity-100 transition-opacity" />
                                <div className="relative w-12 h-12 rounded-2xl bg-black border border-white/10 flex items-center justify-center overflow-hidden">
                                    <motion.span 
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        className="text-2xl"
                                    >
                                        ✦
                                    </motion.span>
                                </div>
                            </div>
                            <span className="font-bold text-xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
                                EDU
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </motion.button>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 p-6 space-y-3">
                {navItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <motion.button
                            key={item.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ x: 5 }}
                            className={`
                                w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all relative group
                                ${collapsed ? "justify-center" : "justify-start"}
                                ${item.active
                                    ? "text-white"
                                    : "text-zinc-500 hover:text-zinc-300"
                                }
                            `}
                        >
                            <AnimatePresence>
                                {item.active && (
                                    <motion.div
                                        layoutId="sidebarActiveIndicator"
                                        className="absolute inset-0 bg-white/[0.03] border border-white/10 rounded-2xl"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-2xl" />
                                        <motion.div 
                                            className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-gradient-to-b from-purple-500 to-cyan-500 rounded-full"
                                            layoutId="sidebarActiveLine"
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            
                            <Icon className={`${collapsed ? "w-7 h-7" : "w-6 h-6"} relative z-10 transition-transform group-hover:scale-110`} />
                            
                            {!collapsed && (
                                <span className="relative z-10 font-bold text-sm tracking-wide">
                                    {item.name}
                                </span>
                            )}
                        </motion.button>
                    );
                })}
            </nav>

            {/* User Profile Section - Human Centric */}
            <div className="p-6 mt-auto border-t border-white/5 bg-white/[0.02]">
                <div className={`flex items-center gap-4 ${collapsed ? "justify-center" : "justify-start"}`}>
                    <div className="relative">
                        <div className="w-12 h-12 rounded-full border-2 border-purple-500/50 p-0.5 overflow-hidden">
                            <img 
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mohit" 
                                alt="User Avatar" 
                                className="w-full h-full rounded-full bg-zinc-800"
                            />
                        </div>
                        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-black rounded-full" />
                    </div>
                    
                    {!collapsed && (
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }}
                            className="flex-1"
                        >
                            <p className="text-sm font-bold text-white truncate">Mohit Sahu</p>
                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest truncate">Pro Learner</p>
                        </motion.div>
                    )}

                    {!collapsed && (
                        <button className="p-2 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-white transition-colors">
                            <LogOut className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-purple-500/10 to-transparent pointer-events-none" />
        </motion.aside>
    );
}
