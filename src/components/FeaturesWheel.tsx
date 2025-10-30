import { motion } from 'motion/react';
import { User, MessageCircle, Search, Edit, UserCircle, Shield } from 'lucide-react';

const FeaturesWheel = () => {
  const features = [
    { name: 'User Authentication', icon: User, angle: 0 },
    { name: 'Comments & Likes', icon: MessageCircle, angle: 60 },
    { name: 'Search', icon: Search, angle: 120 },
    { name: 'Blog Editor', icon: Edit, angle: 180 },
    { name: 'User Profile', icon: UserCircle, angle: 240 },
    { name: 'Admin Dashboard', icon: Shield, angle: 300 },
  ];

  const radius = 200;
  const centerX = 250;
  const centerY = 250;

  return (
    <div className="relative w-[500px] h-[500px] mx-auto">
      {/* Central Circle */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                   w-24 h-24 bg-white/20 backdrop-blur-md rounded-full border border-white/30
                   flex items-center justify-center shadow-2xl"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="text-white"
        >
          <Edit size={32} />
        </motion.div>
      </motion.div>

      {/* Feature Cards */}
      {features.map((feature, index) => {
        const IconComponent = feature.icon;
        const x = centerX + radius * Math.cos((feature.angle - 90) * Math.PI / 180);
        const y = centerY + radius * Math.sin((feature.angle - 90) * Math.PI / 180);

        return (
          <div key={feature.name}>
            {/* Connecting Line */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ zIndex: 0 }}
            >
              <motion.line
                x1={centerX}
                y1={centerY}
                x2={x}
                y2={y}
                stroke="rgba(255, 255, 255, 0.3)"
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 1 + index * 0.1 }}
              />
            </svg>

            {/* Feature Card */}
            <motion.div
              initial={{ scale: 0, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: 0.8 + index * 0.15,
                type: "spring",
                bounce: 0.4 
              }}
              whileHover={{ 
                scale: 1.1,
                boxShadow: "0 0 30px rgba(255, 255, 255, 0.3)",
              }}
              className="absolute w-32 h-32 bg-white/10 backdrop-blur-md rounded-2xl 
                         border border-white/20 flex flex-col items-center justify-center
                         cursor-pointer transition-all duration-300 hover:bg-white/20
                         hover:border-white/40"
              style={{
                left: x - 64,
                top: y - 64,
                zIndex: 10,
              }}
            >
              <IconComponent className="text-white mb-2" size={28} />
              <span className="text-white text-center text-sm px-2 leading-tight">
                {feature.name}
              </span>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};

export default FeaturesWheel;