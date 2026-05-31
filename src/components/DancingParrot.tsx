import { motion } from 'motion/react';
import { ParrotConfig } from '../types';

interface DancingParrotProps {
  config: ParrotConfig;
  danceStyle?: string;
  speed?: number; // Ignored or used for scaling
  isEvolved?: boolean; // Ignored, no evolved state
  onClick?: () => void;
}

export default function DancingParrot({
  config,
  onClick
}: DancingParrotProps) {
  const parrotType = config.parrotType || 'parrot';

  // Construct URL for real Cult of the Party Parrot GIFs
  const parrotGifUrl = `https://cultofthepartyparrot.com/parrots/hd/${parrotType}.gif`;

  return (
    <div
      id="dancing-parrot-container"
      className="relative flex items-center justify-center cursor-pointer select-none"
      onClick={onClick}
    >
      {/* Primary Wrapper: Completely stable, normal, with subtle hover bounce, zero continuous shaking */}
      <motion.div
        className="relative w-40 h-40 flex items-center justify-center filter drop-shadow-md"
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        {/* THE REAL WEB PARTY PARROT DANCING INTERNET GIF */}
        <img
          id="party-parrot-gif-img"
          src={parrotGifUrl}
          alt={`Dancing Party Parrot - ${parrotType}`}
          referrerPolicy="no-referrer"
          className="w-32 h-32 object-contain pointer-events-none relative z-10"
        />
      </motion.div>
    </div>
  );
}
