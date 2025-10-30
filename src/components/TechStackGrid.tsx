import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

const TechStackGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const techStack = [
    { name: 'React', icon: '⚛️', description: 'Frontend Framework' },
    { name: 'Node.js', icon: '🟢', description: 'Backend Runtime' },
    { name: 'MongoDB', icon: '🍃', description: 'Database' },
    { name: 'GitHub', icon: '🐙', description: 'Version Control' },
    { name: 'TypeScript', icon: '🔷', description: 'Type Safety' },
    { name: 'Tailwind', icon: '🎨', description: 'Styling' },
    { name: 'Express', icon: '🚀', description: 'API Framework' },
    { name: 'JWT', icon: '🔐', description: 'Authentication' },
  ];

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
      {techStack.map((tech, index) => (
        <motion.div
          key={tech.name}
          initial={{ opacity: 0, y: 50, rotateY: 180 }}
          animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="group perspective-1000"
        >
          <motion.div
            whileHover={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
            className="relative w-full h-32 preserve-3d cursor-pointer"
          >
            {/* Front Face */}
            <div className="absolute inset-0 backface-hidden bg-white/10 backdrop-blur-md 
                           rounded-xl border border-white/20 flex flex-col items-center 
                           justify-center hover:border-white/40 transition-all duration-300
                           group-hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              <div className="text-4xl mb-2">{tech.icon}</div>
              <h3 className="text-white">{tech.name}</h3>
            </div>

            {/* Back Face */}
            <div className="absolute inset-0 backface-hidden rotateY-180 bg-white/15 
                           backdrop-blur-md rounded-xl border border-white/30 flex flex-col 
                           items-center justify-center p-4 text-center
                           shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              <div className="text-2xl mb-2">{tech.icon}</div>
              <h3 className="text-white mb-1">{tech.name}</h3>
              <p className="text-white/80 text-sm">{tech.description}</p>
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default TechStackGrid;