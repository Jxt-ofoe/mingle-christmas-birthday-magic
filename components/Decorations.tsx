import React, { useEffect, useState } from 'react';

const Snowflake: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div className="absolute text-white pointer-events-none animate-snow opacity-70" style={style}>
    ❄
  </div>
);

const Heart: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div className="absolute text-pink-300 pointer-events-none animate-snow opacity-60" style={style}>
    ❤
  </div>
);

export const Decorations: React.FC = () => {
  const [flakes, setFlakes] = useState<Array<{ id: number; left: string; duration: string; delay: string; size: string }>>([]);
  const [hearts, setHearts] = useState<Array<{ id: number; left: string; duration: string; delay: string; size: string }>>([]);

  useEffect(() => {
    // Generate static random values once on mount to avoid re-render jitter
    const newFlakes = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${Math.random() * 5 + 5}s`,
      delay: `${Math.random() * 5}s`,
      size: `${Math.random() * 1.5 + 0.5}rem`,
    }));
    setFlakes(newFlakes);

    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${Math.random() * 6 + 6}s`,
      delay: `${Math.random() * 5}s`,
      size: `${Math.random() * 1 + 0.5}rem`,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Falling Elements */}
      {flakes.map((f) => (
        <Snowflake
          key={`flake-${f.id}`}
          style={{ left: f.left, animationDuration: f.duration, animationDelay: f.delay, fontSize: f.size }}
        />
      ))}
      {hearts.map((h) => (
        <Heart
          key={`heart-${h.id}`}
          style={{ left: h.left, animationDuration: h.duration, animationDelay: h.delay, fontSize: h.size }}
        />
      ))}

      {/* Fixed Bottom Decorations */}
      <div className="absolute bottom-0 left-4 text-6xl md:text-8xl animate-shake-gentle origin-bottom z-10">
        🎄
      </div>
      <div className="absolute bottom-4 right-4 text-5xl md:text-7xl animate-bounce-custom z-10">
        🎁
      </div>
      <div className="absolute bottom-4 right-24 md:right-32 text-4xl md:text-6xl animate-pulse z-10 transform -rotate-12">
        ⛄
      </div>

      {/* Snow Ground */}
      <div className="absolute bottom-0 left-0 w-full h-8 md:h-12 bg-white opacity-80 rounded-t-[50%] blur-sm z-0 translate-y-4 scale-110"></div>
    </div>
  );
};