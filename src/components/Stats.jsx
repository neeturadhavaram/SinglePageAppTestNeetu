import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Activity, HardDrive, Zap } from 'lucide-react';

const Stats = () => {
    return (
        <section className="py-24 relative">
            <div className="backdrop-blur-xl bg-[rgba(15,23,42,0.6)] border border-white/10 shadow-xl p-8 rounded-3xl relative overflow-hidden">
                {/* Decorative background glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] -z-10" />

                <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">System Status</h2>
                        <p className="text-gray-400">Real-time metrics from global nodes</p>
                    </div>
                    <div className="flex gap-2 mt-4 md:mt-0">
                        <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Operational
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        title="Total Users"
                        value="128.4K"
                        trend="+12%"
                        icon={<Users className="w-5 h-5 text-blue-400" />}
                    />
                    <StatCard
                        title="Active Sessions"
                        value="4,239"
                        trend="+5%"
                        icon={<Activity className="w-5 h-5 text-purple-400" />}
                    />
                    <StatCard
                        title="Processing Power"
                        value="98.2%"
                        trend="+2%"
                        icon={<Zap className="w-5 h-5 text-yellow-400" />}
                    />
                    <StatCard
                        title="Storage Used"
                        value="450 TB"
                        trend="+24%"
                        icon={<HardDrive className="w-5 h-5 text-pink-400" />}
                    />
                </div>

                {/* Mock Chart Area */}
                <div className="mt-8 h-48 w-full bg-black/20 rounded-xl border border-white/5 flex items-end justify-between px-4 pb-0 overflow-hidden">
                    {[40, 65, 55, 80, 70, 90, 85, 95, 80, 75, 85, 90].map((h, i) => (
                        <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            whileInView={{ height: `${h}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.05 }}
                            className="w-full mx-1 bg-gradient-to-t from-blue-600/20 to-blue-500/50 rounded-t-sm hover:from-blue-600/40 hover:to-blue-500/70 transition-colors"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

const StatCard = ({ title, value, trend, icon }) => (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group">
        <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-black/20 text-white group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <span className="text-green-400 text-xs font-medium flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> {trend}
            </span>
        </div>
        <div className="text-2xl font-bold mb-1">{value}</div>
        <div className="text-gray-400 text-xs">{title}</div>
    </div>
);

export default Stats;
