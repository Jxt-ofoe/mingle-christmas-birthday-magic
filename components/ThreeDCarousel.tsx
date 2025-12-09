import React, { useState, useRef, useEffect } from 'react';
import { Photo } from '../types';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface ThreeDCarouselProps {
  photos: Photo[];
  onSelect?: (photo: Photo) => void;
  rotationSpeed?: number;
}

export const ThreeDCarousel: React.FC<ThreeDCarouselProps> = ({ 
  photos, 
  onSelect,
  rotationSpeed = 0.2
}) => {
  const [theta, setTheta] = useState(0);
  const [radius, setRadius] = useState(250);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  
  const carouselRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startTheta = useRef(0);

  const photoCount = photos.length;
  const angle = 360 / photoCount;

  // Auto-rotation loop
  useEffect(() => {
    let animationFrameId: number;
    const animate = () => {
      // Rotate if not paused, not dragging, and no photo is selected (zoomed)
      if (!isPaused && !isDragging.current && !selectedPhoto) {
        setTheta((prev) => prev - rotationSpeed);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, rotationSpeed, selectedPhoto]);

  // Adjust radius based on screen size and photo count to ensure spacing
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const isMobile = w < 640;
      
      // Base width of the card
      const cardWidth = isMobile ? 200 : 280; 
      // Gap between cards - Reduced to make it rounder/tighter
      const gap = 20; 
      
      // Calculate radius required to create this gap
      const sides = photoCount;
      const safeSides = Math.max(sides, 3);
      // r = (w / 2) / tan(PI / n)
      // We add the gap to the width to calculate the circumference needed
      const calculatedRadius = ((cardWidth + gap) / 2) / Math.tan(Math.PI / safeSides);
      
      // Ensure a minimum radius but allow it to be tighter than before
      const baseRadius = isMobile ? 150 : 300;
      
      setRadius(Math.max(calculatedRadius, baseRadius));
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [photoCount]);

  const rotate = (dir: 'left' | 'right') => {
    setTheta((prev) => prev + (dir === 'left' ? -angle : angle));
  };

  // Touch/Swipe Logic
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    if (selectedPhoto) return;
    isDragging.current = true;
    startX.current = 'touches' in e ? e.touches[0].clientX : e.clientX;
    startTheta.current = theta;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging.current || selectedPhoto) return;
    const currentX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const diff = currentX - startX.current;
    // Sensitivity factor
    setTheta(startTheta.current + (diff * 0.5)); 
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo);
    if (onSelect) onSelect(photo);
  };

  return (
    <div 
      className="relative w-full h-[400px] md:h-[600px] flex items-center justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />

      {/* Perspective Container */}
      <div className="perspective-1000 w-full h-full flex items-center justify-center">
        {/* Carousel */}
        <div
          ref={carouselRef}
          className="relative w-[200px] md:w-[280px] h-[300px] md:h-[400px] transform-style-3d transition-transform duration-75 ease-linear cursor-grab active:cursor-grabbing"
          style={{ transform: `rotateY(${theta}deg)` }}
          onMouseDown={handleTouchStart}
          onMouseMove={handleTouchMove}
          onMouseUp={handleTouchEnd}
          onMouseLeave={handleTouchEnd}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="absolute inset-0 bg-white p-2 rounded-lg shadow-2xl border-4 border-white select-none backface-hidden"
              style={{
                transform: `rotateY(${index * angle}deg) translateZ(${radius}px)`,
              }}
              onClick={(e) => {
                e.stopPropagation();
                handlePhotoClick(photo);
              }}
            >
              <div className="relative w-full h-full overflow-hidden rounded group">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover pointer-events-none group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-center text-sm font-dancing opacity-0 group-hover:opacity-100 transition-opacity">
                  {photo.caption.substring(0, 20)}...
                </div>
                <div className="absolute top-2 right-2 bg-white/80 p-1 rounded-full text-black opacity-70 group-hover:opacity-100 transition-opacity">
                   <Maximize2 size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-8 z-20 pointer-events-none">
        <button
          onClick={(e) => { e.stopPropagation(); rotate('left'); }}
          className="p-3 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-sm transition-colors pointer-events-auto hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); rotate('right'); }}
          className="p-3 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-sm transition-colors pointer-events-auto hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>
      </div>
      
      <p className="absolute bottom-16 md:bottom-20 text-white/60 text-sm font-roboto animate-pulse pointer-events-none">
        Swipe to spin • Tap to open
      </p>

      {/* Zoomed View Overlay */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedPhoto(null)}
        >
          <button 
            onClick={(e) => { e.stopPropagation(); setSelectedPhoto(null); }}
            className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors z-[110] shadow-lg border border-white/20"
            aria-label="Close zoomed view"
          >
            <X size={32} />
          </button>
          
          <div 
            className="relative max-w-5xl w-full flex flex-col items-center animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={selectedPhoto.url} 
              alt={selectedPhoto.caption}
              className="max-h-[80vh] w-auto rounded-lg shadow-2xl border-4 border-white/20 object-contain bg-black"
            />
            <p className="mt-6 text-white text-2xl md:text-3xl font-dancing text-center drop-shadow-lg max-w-2xl leading-relaxed">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};