import React, { useState, useEffect } from 'react';

interface TypingEffectProps {
  text: string;
  speed?: number;
  startDelay?: number;
  className?: string;
  onComplete?: () => void;
  cursorColor?: string;
}

export const TypingEffect: React.FC<TypingEffectProps> = ({
  text,
  speed = 50,
  startDelay = 0,
  className = '',
  onComplete,
  cursorColor = 'white'
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    
    // Initial delay
    timeout = setTimeout(() => {
      setHasStarted(true);
      setIsTyping(true);
    }, startDelay);

    return () => clearTimeout(timeout);
  }, [startDelay]);

  useEffect(() => {
    if (!hasStarted) return;

    if (displayedText.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed + (Math.random() * 20)); // Add slight randomness for realism
      return () => clearTimeout(timeout);
    } else if (isTyping) {
      setIsTyping(false);
      if (onComplete) onComplete();
    }
  }, [displayedText, hasStarted, text, speed, isTyping, onComplete]);

  return (
    <div className={className}>
      {displayedText}
      <span
        className={`inline-block w-0.5 h-[1em] ml-1 align-middle animate-pulse`}
        style={{ backgroundColor: cursorColor }}
      >
        &nbsp;
      </span>
    </div>
  );
};