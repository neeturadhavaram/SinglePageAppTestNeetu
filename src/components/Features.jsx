import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Globe, Shield, Zap, Layers, Smartphone } from 'lucide-react';

const features = [
    {
        icon: <Cpu className="w-6 h-6 text-blue-400" />,
        title: 'AI Processing',
        description: 'Advanced neural networks processing your data in real-time with zero latency.',
    },
    {
        icon: <Globe className="w-6 h-6 text-purple-400" />,
        title: 'Global Scale',
        description: 'Distributed edge computing ensuring your application runs fast anywhere.',
    },
    {
        icon: <Shield className="w-6 h-6 text-green-400" />,
        title: 'Military Grade',
        description: 'End-to-end encryption with quantum-resistant security protocols.',
    },
    {
        icon: <Zap className="w-6 h-6 text-yellow-400" />,
        title: 'Instant Deploy',
        description: 'Push to production in seconds with our automated CI/CD pipelines.',
    },
    {
        icon: <Layers className="w-6 h-6 text-pink-400" />,
        title: 'Tech Stack',
        description: 'Built on the most advanced modern frameworks for maximum performance.',
    },
    {
        icon: <Smartphone className="w-6 h-6 text-cyan-400" />,
        title: 'Mobile First',
        description: 'Responsive design that works perfectly on every device, every time.',
    },
];

const Features = () => {
    return (
        <section className="py-24 relative">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Powerful</span> capabilities
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Everything you need to build the next generation of applications,
                    packaged in a beautiful interface.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm group"
                    >
                        <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-blue-400 transition-colors">
                            {feature.title}
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Features;
