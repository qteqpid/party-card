export interface Wish {
  id: string;
  sender: string;
  content: string;
  color: string;
  emoji: string;
  timestamp: string;
}

export type DanceStyle = 'pigeon' | 'vibrate' | 'bounce' | 'breakdance' | 'dizzy';

export type BackgroundTheme = 'strobe' | 'gradient' | 'retro' | 'stars' | 'heartbeat';

export interface ParrotConfig {
  parrotType: 'parrot' | 'congaparrot' | 'fastparrot' | 'gothparrot' | 'copparrot' | 'shuffleparrot' | 'bunnies';
  color: string;
}
