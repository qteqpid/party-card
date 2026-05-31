import { motion } from 'motion/react';

interface InteractiveTextProps {
  onCelebrate: () => void;
  speed: number;
}

export default function InteractiveText({ speed }: InteractiveTextProps) {
  // Split text into individual characters for cool bouncy letters stagger effect
  const word = "王怡然生日快乐";
  const colors = [
    'text-pink-500', 
    'text-purple-500', 
    'text-cyan-500', 
    'text-amber-500', 
    'text-red-500', 
    'text-emerald-500', 
    'text-indigo-500'
  ];

  return (
    <div id="interactive-text-wrapper" className="relative flex flex-col items-center">
      {/* Main Dynamic Text */}
      <motion.div
        id="birthday-text-container"
        className="relative group rounded-2xl p-2.5 transition-all select-none"
      >
        {/* Glow backdrop representing magical party neon lights */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 rounded-2xl blur-md opacity-75 animate-pulse" />
        
        {/* Actual textured container */}
        <div className="relative bg-white/95 px-6 py-4 rounded-[14px] border border-pink-100 shadow-md flex items-center justify-center gap-0.5 overflow-hidden">
          {word.split('').map((char, index) => {
            const colorClass = colors[index % colors.length];
            return (
              <motion.span
                key={index}
                className={`inline-block text-2xl sm:text-3xl md:text-4xl font-black ${colorClass} tracking-wider font-sans`}
                animate={{
                  y: [0, -14, 0],
                  scale: [1, 1.15, 1],
                  rotate: [0, index % 2 === 0 ? 8 : -8, 0],
                  textShadow: [
                    '0 0 4px rgba(255,105,180,0.1)',
                    '0 0 12px rgba(255,105,180,0.5)',
                    '0 0 4px rgba(255,105,180,0.1)',
                  ],
                }}
                transition={{
                  duration: (1.2 / speed) * 1.1,
                  repeat: Infinity,
                  delay: index * 0.08,
                  ease: 'easeInOut',
                }}
              >
                {char}
              </motion.span>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

