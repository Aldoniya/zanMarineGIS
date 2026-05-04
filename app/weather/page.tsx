'use client';
import { motion } from 'motion/react';
import { CloudSun, Wind, Droplets } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function WeatherPage() {
  return (
    <div className="h-screen bg-slate-950 text-white p-6">
      <h1 className="text-2xl font-bold mb-8">7-Day Maritime Forecast</h1>
      
      <motion.div 
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {[1, 2, 3, 4, 5, 6, 7].map(day => (
            <motion.div 
                key={day} 
                variants={itemVariants}
                className="bg-slate-900 p-4 rounded-lg border border-slate-700 flex items-center justify-between"
                whileHover={{ scale: 1.02 }}
            >
                <span className="font-bold">Day {day}</span>
                <span className="flex items-center gap-4 text-slate-300">
                    <span className="flex items-center gap-1">
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
                            <CloudSun size={18} className="text-yellow-400"/>
                        </motion.div>
                        Sunny
                    </span>
                    <span className="flex items-center gap-1">
                        <motion.div animate={{ x: [-5, 5, -5] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                            <Wind size={18} className="text-sky-300"/>
                        </motion.div>
                        12kts NE
                    </span>
                    <span className="flex items-center gap-1">
                        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}>
                            <Droplets size={18} className="text-blue-400"/>
                        </motion.div>
                        10% Rain
                    </span>
                </span>
                <motion.span 
                    className="text-xl font-bold text-sky-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    28°C
                </motion.span>
            </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
