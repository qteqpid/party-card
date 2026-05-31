/**
 * Principal Application component for Wang Yiran's Birthday Card
 */
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Gift, 
  Clock,
  Heart
} from 'lucide-react';

import { BackgroundTheme, ParrotConfig } from './types';
import DancingParrot from './components/DancingParrot';
import InteractiveText from './components/InteractiveText';

// Beautiful pastel/neon party colors for soft transition backdrops (always cheerful, gentle and safe!)
const PARTY_COLORS = [
  'bg-pink-100',      // Hot Pink
  'bg-rose-100',      // Peach Blossom Rose
  'bg-purple-100',    // Violet Purple
  'bg-sky-100',       // Soft Sky Blue
  'bg-cyan-100',      // Sky Cyan
  'bg-amber-100',     // Canary Yellow
  'bg-emerald-100',   // Mint Emerald
  'bg-rose-50',       // Rose Cream
];

// Gradients for transitions
const GRADIENTS = [
  'from-pink-100 via-rose-100 to-amber-100',
  'from-cyan-100 via-sky-100 to-indigo-100',
  'from-emerald-100 via-teal-100 to-cyan-100',
  'from-purple-100 via-fuchsia-100 to-pink-100',
  'from-amber-100 via-orange-100 to-rose-100',
];

interface Particle {
  id: string;
  x: number;
  y: number;
  emoji: string;
  size: number;
  rotation: number;
  velocity: { x: number; y: number };
  opacity: number;
}

const REMAINING_PARROT_TYPES = [
  'parrot',
  'congaparrot',
  'fastparrot',
  'gothparrot',
  'copparrot',
  'shuffleparrot'
] as const;

export default function App() {
  const speed = 1.2; // Speed multiplier for text bounce
  const [backgroundTheme, setBackgroundTheme] = useState<BackgroundTheme>('gradient');
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [isAutoCycling, setIsAutoCycling] = useState(true);
  const [isCandleLit, setIsCandleLit] = useState(true);
  const [wishCount, setWishCount] = useState(0);
  const [showWishSuccess, setShowWishSuccess] = useState(false);

  // Parrot Species Configuration
  const [parrotConfig, setParrotConfig] = useState<ParrotConfig>({
    parrotType: 'parrot',
    color: '#FF4081', // pink start
  });

  // Particle System
  const [particles, setParticles] = useState<Particle[]>([]);
  
  // Current local digital clock for the status panel
  const [timeStr, setTimeStr] = useState('');

  // Setup clock loops
  useEffect(() => {
    // Digital birthday clock loop
    const clockTimer = setInterval(() => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);

    return () => {
      clearInterval(clockTimer);
    };
  }, []);

  // Auto cycling effect for the remaining parrot species loop
  useEffect(() => {
    if (!isAutoCycling) return;
    
    const interval = setInterval(() => {
      setParrotConfig((prev) => {
        const currentSpecie = prev.parrotType || 'parrot';
        const currentIndex = REMAINING_PARROT_TYPES.indexOf(currentSpecie as any);
        const nextIndex = (currentIndex + 1) % REMAINING_PARROT_TYPES.length;
        return {
          ...prev,
          parrotType: REMAINING_PARROT_TYPES[nextIndex],
        };
      });
    }, 3500); // Switch to the next original party parrot every 3.5 seconds beautifully

    return () => clearInterval(interval);
  }, [isAutoCycling]);

  // Dynamic gentle background color rotation if theme is strobe (slow and automatic)
  useEffect(() => {
    if (backgroundTheme !== 'strobe') return;
    
    const strobeTimer = setInterval(() => {
      setCurrentBgIndex((idx) => (idx + 1) % PARTY_COLORS.length);
    }, 2500); // Gentle 2.5s color transition

    return () => clearInterval(strobeTimer);
  }, [backgroundTheme]);

  // Frame animation loop for flying celebration particles
  useEffect(() => {
    if (particles.length === 0) return;

    let animId: number;
    const update = () => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.velocity.x,
            y: p.y + p.velocity.y,
            velocity: {
              x: p.velocity.x * 0.98,
              y: p.velocity.y * 0.98 + 0.12, // gravity pulling down
            },
            rotation: p.rotation + p.velocity.x * 1.5,
            opacity: p.opacity - 0.012,
          }))
          .filter((p) => p.opacity > 0 && p.y < window.innerHeight + 100)
      );
      animId = requestAnimationFrame(update);
    };

    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [particles]);

  // Trigger burst of happy items (cakes, streamers, balloons, parrots) Anywhere or on specific events
  const triggerConfettiBurst = (xPercent = 50, yPercent = 50) => {
    const emojis = ['🎈', '🎉', '🍰', '🧁', '🌸', '🥳', '🎁', '💖', '🍿', '👑', '⭐️', '🦜', '🕊️'];
    const pCount = 30 + Math.floor(Math.random() * 25);
    const newParticles: Particle[] = [];

    for (let i = 0; i < pCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speedMagnitude = 3 + Math.random() * 8;
      newParticles.push({
        id: `p-${Date.now()}-${Math.random()}`,
        x: xPercent,
        y: yPercent,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        size: 16 + Math.floor(Math.random() * 24),
        rotation: Math.random() * 360,
        velocity: {
          x: Math.cos(angle) * speedMagnitude,
          y: Math.sin(angle) * speedMagnitude - 3, // push upwards
        },
        opacity: 1,
      });
    }

    setParticles((prev) => [...prev, ...newParticles].slice(-150)); // cap max particles
  };

  // Get current background CSS class
  const getBackgroundClass = () => {
    if (backgroundTheme === 'strobe') {
      return PARTY_COLORS[currentBgIndex];
    }
    if (backgroundTheme === 'gradient') {
      return `bg-gradient-to-tr ${GRADIENTS[currentBgIndex % GRADIENTS.length]}`;
    }
    if (backgroundTheme === 'retro') {
      return 'bg-[#FFF8E1]'; // Warm retro parchment cream
    }
    if (backgroundTheme === 'stars') {
      return 'bg-gradient-to-b from-[#FFF0F5] to-[#E6E6FA]'; // Star light lavender/lavender-blush
    }
    if (backgroundTheme === 'heartbeat') {
      return 'bg-rose-50';
    }
    return 'bg-slate-50';
  };

  return (
    <div 
      id="app-root"
      className={`min-h-screen ${getBackgroundClass()} transition-all duration-300 relative overflow-x-hidden flex flex-col justify-between font-sans selection:bg-pink-200`}
    >
      {/* Absolute floating particles elements (confetti simulation) */}
      <div id="particles-container" className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}px`,
              transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
              fontSize: `${p.size}px`,
              opacity: p.opacity,
              transition: 'opacity 0.1s linear',
            }}
          >
            {p.emoji}
          </div>
        ))}
      </div>



      {/* TOP DECORATIVE BROADCAST HEADER BAR */}
      <header id="stage-header" className="bg-white/85 backdrop-blur-md shadow-sm border-b border-pink-100 py-3 px-4 flex flex-col sm:flex-row items-center justify-between gap-3 z-10">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
            </span>
            <div className="bg-pink-100 p-2 rounded-xl text-pink-600">
              <Gift className="w-5 h-5 animate-bounce" />
            </div>
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-black text-slate-800 tracking-wide font-sans flex items-center gap-1.5">
              <span>王怡然的生日贺卡 🎈</span>
            </h1>
            <p className="text-slate-500 text-[10px] sm:text-xs">
              愿怡然岁岁皆欢愉
            </p>
          </div>
        </div>

        {/* Top Info Badges */}
        <div className="flex items-center gap-2 text-xs">
          <div className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-mono font-medium flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{timeStr || '12:00:00'}</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER CONTENT BODY */}
      <main id="app-main-content" className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6 flex-grow">
        
        {/* PARROT MAIN ENTERTAINMENT BENT STAGE CARDS */}
        <div className="max-w-3xl mx-auto w-full">
          
          {/* THE MAGICAL DANCING PARROT PERFORMANCE STAGE */}
          <div id="performance-stage" className="bg-white/90 backdrop-blur-sm rounded-[32px] p-6 border border-pink-100 relative shadow-sm overflow-hidden flex flex-col justify-between min-h-[490px]">
            
            {/* Top Hanging Birthday Bunting */}
            <div className="absolute top-0 inset-x-0 h-8 flex justify-between px-6 pointer-events-none z-10 overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 400 40" preserveAspectRatio="none">
                {/* String */}
                <path d="M 0,0 Q 100,20 200,5 Q 300,20 400,0" fill="none" stroke="#F472B6" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.6" />
                {/* Triangular Flags */}
                <polygon points="15,0 30,0 22.5,18" fill="#F472B6" />
                <polygon points="50,2 65,3 57.5,20" fill="#60A5FA" />
                <polygon points="85,3 100,4 92.5,21" fill="#FBBF24" />
                <polygon points="120,5 135,6 127.5,23" fill="#34D399" />
                <polygon points="155,5 170,4 162.5,22" fill="#A78BFA" />
                <polygon points="190,4 205,3 197.5,21" fill="#F472B6" />
                <polygon points="225,3 240,4 232.5,22" fill="#34D399" />
                <polygon points="260,5 275,6 267.5,23" fill="#60A5FA" />
                <polygon points="295,4 310,3 302.5,21" fill="#FBBF24" />
                <polygon points="330,2 345,1 337.5,19" fill="#A78BFA" />
                <polygon points="365,0 380,0 372.5,17" fill="#F472B6" />
              </svg>
            </div>

            {/* Left Floating Balloon Bundle */}
            <motion.div 
              onClick={() => {
                triggerConfettiBurst(20, 60);
              }}
              className="absolute bottom-24 left-4 sm:left-8 cursor-pointer select-none group z-25 hidden sm:block"
              animate={{
                y: [0, -12, 0],
                rotate: [-4, 4, -4]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="relative">
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[9px] bg-pink-500 text-white rounded-full px-1.5 py-0.5 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all font-bold shadow-sm whitespace-nowrap">
                  戳！🎈
                </span>
                {/* Pink Balloon */}
                <div className="w-9 h-11 bg-gradient-to-tr from-pink-400 to-rose-300 rounded-full shadow-md relative">
                  <div className="absolute top-1 left-2 w-2 h-3 bg-white/40 rounded-full" />
                </div>
                {/* Purple Balloon */}
                <div className="w-8 h-10 bg-gradient-to-tr from-purple-400 to-violet-300 rounded-full shadow-md absolute -top-3 -left-3 z-[-1]">
                  <div className="absolute top-1 left-1.5 w-1.5 h-2 bg-white/40 rounded-full" />
                </div>
                {/* Strings */}
                <svg className="w-6 h-10 stroke-slate-300 fill-none -mt-0.5 mx-auto" viewBox="0 0 20 40">
                  <path d="M10,0 Q5,15 10,40" stroke="#CBD5E1" strokeWidth="1.2" />
                </svg>
              </div>
            </motion.div>

            {/* Right Floating Balloon Bundle */}
            <motion.div 
              onClick={() => {
                triggerConfettiBurst(80, 60);
              }}
              className="absolute bottom-28 right-4 sm:right-8 cursor-pointer select-none group z-25 hidden sm:block"
              animate={{
                y: [0, -10, 0],
                rotate: [4, -4, 4]
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6
              }}
            >
              <div className="relative">
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[9px] bg-amber-500 text-white rounded-full px-1.5 py-0.5 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all font-bold shadow-sm whitespace-nowrap">
                  戳！🎈
                </span>
                {/* Yellow Balloon */}
                <div className="w-9 h-11 bg-gradient-to-tr from-amber-400 to-yellow-300 rounded-full shadow-md relative">
                  <div className="absolute top-1 left-2 w-2 h-3 bg-white/40 rounded-full" />
                </div>
                {/* Blue Balloon */}
                <div className="w-8 h-10 bg-gradient-to-tr from-cyan-400 to-sky-300 rounded-full shadow-md absolute -top-3 -right-3 z-[-1]">
                  <div className="absolute top-1 left-1.5 w-1.5 h-2 bg-white/40 rounded-full" />
                </div>
                {/* Strings */}
                <svg className="w-6 h-10 stroke-slate-300 fill-none -mt-0.5 mx-auto" viewBox="0 0 20 40">
                  <path d="M10,0 Q15,15 10,40" stroke="#CBD5E1" strokeWidth="1.2" />
                </svg>
              </div>
            </motion.div>

            {/* Colorful Stage spot-lights, neon decorations */}
            <div className="absolute top-2 left-4 flex gap-1.5 opacity-60">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping" style={{ animationDelay: '0.1s' }} />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-ping" style={{ animationDelay: '0.3s' }} />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-ping" style={{ animationDelay: '0.5s' }} />
              <div className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-ping" style={{ animationDelay: '0.7s' }} />
            </div>

            {/* Backstage ambient ring glow */}
            <div className="absolute inset-x-0 bottom-28 top-20 bg-gradient-to-t from-pink-500/5 via-violet-500/0 to-transparent blur-2xl pointer-events-none" />

            {/* STAGE FLOOR GRAPHIC */}
            <div className="absolute bottom-28 inset-x-12 h-4 rounded-full bg-slate-200/50 border border-slate-300/20 blur-xs pointer-events-none" />

            {/* THE MASTERPIECE DANCERS PLACEMENT GROUP */}
            <div className="relative flex-grow flex items-center justify-center my-4">
              {/* CENTRAL MAIN CELEBRATED HERO PARROT */}
              <div className="z-10 transform scale-100 sm:scale-110 transition-transform origin-bottom">
                <DancingParrot
                  config={parrotConfig}
                  onClick={() => triggerConfettiBurst(50, 40)}
                />
              </div>
            </div>



            {/* INTERACTIVE DYNAMIC TARGET TEXT: "生日快乐" */}
            <div className="mt-2 text-center z-10">
              <InteractiveText 
                onCelebrate={() => triggerConfettiBurst(50, 50)} 
                speed={speed} 
              />
            </div>
          </div>
        </div>



      </main>

      {/* FOOTER WISH BANNER BRANDING */}
      <footer id="app-footer" className="bg-white/90 backdrop-blur-md border-t border-slate-200/50 py-5 text-center mt-12 z-10 px-4">
        <div className="max-w-2xl mx-auto space-y-1.5 flex flex-col items-center">
          <div className="flex items-center justify-center gap-1.5 text-xs text-rose-500 font-bold">
            <Heart className="w-4 h-4 fill-rose-500 stroke-none animate-pulse" />
            <span>祝王怡然考神附体，美梦成真！</span>
          </div>

          <div className="text-xs font-semibold text-slate-400 mt-2 tracking-wide font-mono select-none">
            from @zgy
          </div>
        </div>
      </footer>
    </div>
  );
}
