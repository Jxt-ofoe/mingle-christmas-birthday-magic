import React from 'react';
import { MusicState } from '../types';
import { Music, Gift, VolumeX } from 'lucide-react';

interface MusicControllerProps {
  musicState: MusicState;
  onToggle: () => void;
}

export const MusicController: React.FC<MusicControllerProps> = ({ musicState, onToggle }) => {
  const getIcon = () => {
    switch (musicState) {
      case MusicState.CHRISTMAS: return <span className="text-xl">🎄</span>;
      case MusicState.BIRTHDAY: return <span className="text-xl">🎂</span>;
      case MusicState.MUTED: return <VolumeX className="w-6 h-6 text-gray-400" />;
    }
  };

  const getLabel = () => {
    switch (musicState) {
      case MusicState.CHRISTMAS: return "Xmas Vibe";
      case MusicState.BIRTHDAY: return "Bday Party";
      case MusicState.MUTED: return "Muted";
    }
  };

  return (
    <button
      onClick={onToggle}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full hover:bg-white/30 transition-all shadow-lg text-white font-medium"
      aria-label="Toggle Music"
    >
      {getIcon()}
      <span className="hidden md:inline font-roboto text-sm uppercase tracking-wider">
        {getLabel()}
      </span>
    </button>
  );
};