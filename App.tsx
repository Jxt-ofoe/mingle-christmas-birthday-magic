import React, { useState, useRef, useEffect } from 'react';
import { MusicState, ViewState, Photo, Song } from './types';
import { MUSIC_URLS, BIRTHDAY_MESSAGE, PLAYLIST, GALLERY_PHOTOS } from './constants';
import { Decorations } from './components/Decorations';
import { MusicController } from './components/MusicController';
import { TypingEffect } from './components/TypingEffect';
import { ThreeDCarousel } from './components/ThreeDCarousel';
import { Heart, Music, Mail, Image as ImageIcon, Star, X, Play, Pause } from 'lucide-react';

interface ModalWrapperProps {
  children: React.ReactNode;
  title: string;
  onClose: () => void;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({ children, title, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col relative">
      <div className="p-6 border-b flex justify-between items-center bg-gray-50">
        <h2 className="text-2xl font-playfair font-bold text-gray-800">{title}</h2>
        <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full">
          <X className="w-6 h-6 text-gray-500" />
        </button>
      </div>
      <div className="p-6 overflow-y-auto scrollbar-hide flex-1">
        {children}
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('LOGIN');
  const [musicState, setMusicState] = useState<MusicState>(MusicState.CHRISTMAS);
  const [inputCode, setInputCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  // Audio Refs - Initialized in useEffect to prevent constant recreation
  const christmasAudio = useRef<HTMLAudioElement | null>(null);
  const birthdayAudio = useRef<HTMLAudioElement | null>(null);
  const playlistAudioRef = useRef<HTMLAudioElement | null>(null);

  // Modals
  const [activeModal, setActiveModal] = useState<'NONE' | 'MESSAGE' | 'PLAYLIST' | 'GALLERY' | 'EASTEREGG'>('NONE');

  // Playlist state
  const [currentSongId, setCurrentSongId] = useState<string | null>(null);

  // --- Audio Management System ---
  useEffect(() => {
    // Initialize audio objects once
    christmasAudio.current = new Audio(MUSIC_URLS.CHRISTMAS);
    birthdayAudio.current = new Audio(MUSIC_URLS.BIRTHDAY);
    
    if (christmasAudio.current) {
      christmasAudio.current.loop = true;
      christmasAudio.current.volume = 0.4;
    }
    if (birthdayAudio.current) {
      birthdayAudio.current.loop = true;
      birthdayAudio.current.volume = 0.4;
    }
    
    // Cleanup
    return () => {
      christmasAudio.current?.pause();
      birthdayAudio.current?.pause();
      playlistAudioRef.current?.pause();
    };
  }, []);

  const handleMusicToggle = () => {
    if (musicState === MusicState.CHRISTMAS) {
      setMusicState(MusicState.BIRTHDAY);
    } else if (musicState === MusicState.BIRTHDAY) {
      setMusicState(MusicState.MUTED);
    } else {
      setMusicState(MusicState.CHRISTMAS);
    }
  };

  // Sync Audio with State and Playlist
  useEffect(() => {
    const cAudio = christmasAudio.current;
    const bAudio = birthdayAudio.current;

    if (!cAudio || !bAudio) return;

    // If a playlist song is playing, background music should be paused
    if (currentSongId) {
       cAudio.pause();
       bAudio.pause();
       return;
    }

    if (view === 'LOGIN') return; // Don't play on login screen

    if (musicState === MusicState.MUTED) {
      cAudio.pause();
      bAudio.pause();
    } else if (musicState === MusicState.CHRISTMAS) {
      bAudio.pause();
      bAudio.currentTime = 0;
      cAudio.play().catch(e => console.log("Autoplay blocked:", e));
    } else if (musicState === MusicState.BIRTHDAY) {
      cAudio.pause();
      cAudio.currentTime = 0;
      bAudio.play().catch(e => console.log("Autoplay blocked:", e));
    }
  }, [musicState, view, currentSongId]);


  // --- View Logic ---

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode === '1225' || inputCode === '2512') {
      setView('WELCOME');
      // Attempt to start audio context on user interaction
      setMusicState(MusicState.CHRISTMAS);
      if (christmasAudio.current) {
        christmasAudio.current.play().catch(e => console.log("Audio start requires interaction", e));
      }
    } else {
      setErrorMsg('Try again! 🎄🎂 Hint: Christmas Day');
      setTimeout(() => setErrorMsg(''), 3000);
    }
  };

  const handleWelcomeComplete = () => {
    setTimeout(() => {
      setView('MAIN');
    }, 4000); // Wait 4 seconds after typing finishes
  };

  // --- Playlist Logic ---
  const toggleSong = (song: Song) => {
    if (currentSongId === song.id) {
      // Pause current
      playlistAudioRef.current?.pause();
      setCurrentSongId(null);
      // Resume background music (effect hook handles this via currentSongId change)
    } else {
      // Stop previous
      if (playlistAudioRef.current) playlistAudioRef.current.pause();
      
      // Play new
      try {
        const newAudio = new Audio(song.url);
        newAudio.volume = 0.6;
        newAudio.onended = () => setCurrentSongId(null);
        
        const playPromise = newAudio.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.error("Playback failed:", error);
            alert("Could not play this song. Please try another.");
          });
        }
        
        playlistAudioRef.current = newAudio;
        setCurrentSongId(song.id);
      } catch (error) {
        console.error("Error creating audio:", error);
      }
    }
  };


  // --- Render Helpers ---

  const renderLogin = () => (
    <div className="flex flex-col items-center justify-center min-h-screen relative z-10 px-4">
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-md text-center transform hover:scale-105 transition-transform duration-300 relative">
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-6xl">🎅</div>
        <h1 className="text-3xl font-playfair font-bold mb-6 bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent">
          Enter the Special Code
        </h1>
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="Hint: Christmas Day (DDMM)"
            className="w-full px-4 py-3 text-center text-xl border-2 border-green-700/30 rounded-lg focus:outline-none focus:border-red-500 bg-white/50 text-black placeholder-gray-500"
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-green-700 text-white font-bold py-3 px-6 rounded-lg hover:shadow-lg transition-all active:scale-95"
          >
            Unwrap Gift 🎁
          </button>
        </form>
        {errorMsg && (
          <p className="mt-4 text-red-600 font-bold animate-bounce">{errorMsg}</p>
        )}
      </div>
    </div>
  );

  const renderWelcome = () => (
    <div className="flex flex-col items-center justify-center min-h-screen relative z-10 text-center px-4">
      <div className="bg-black/30 p-8 rounded-3xl backdrop-blur-md border border-white/20">
        <h1 className="text-4xl md:text-6xl font-dancing text-white font-bold leading-relaxed">
          <TypingEffect 
            text="Merry Christmas & Happy Birthday! 🎄🎂" 
            speed={70} 
            startDelay={500} 
            onComplete={handleWelcomeComplete}
          />
        </h1>
      </div>
    </div>
  );

  const renderMain = () => (
    <div className="min-h-screen relative z-10 flex flex-col items-center pt-20 pb-20 px-4">
      <header className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-dancing font-bold text-white drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]">
          Merry Birthday!
        </h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {/* Card 1: Message */}
        <button onClick={() => setActiveModal('MESSAGE')} className="group bg-white/90 p-6 rounded-2xl shadow-xl hover:-translate-y-2 transition-all duration-300">
          <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-red-200 transition-colors">
            <Mail className="text-red-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-playfair font-bold text-gray-800 text-center">Special Message</h3>
          <p className="text-gray-600 text-center text-sm mt-2">A letter just for you</p>
        </button>

        {/* Card 2: Playlist */}
        <button onClick={() => setActiveModal('PLAYLIST')} className="group bg-white/90 p-6 rounded-2xl shadow-xl hover:-translate-y-2 transition-all duration-300">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-green-200 transition-colors">
            <Music className="text-green-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-playfair font-bold text-gray-800 text-center">Festive Playlist</h3>
          <p className="text-gray-600 text-center text-sm mt-2">Jams for the double celebration</p>
        </button>

        {/* Card 3: 3D Gallery */}
        <button onClick={() => setActiveModal('GALLERY')} className="group bg-white/90 p-6 rounded-2xl shadow-xl hover:-translate-y-2 transition-all duration-300 col-span-1 md:col-span-2">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-blue-200 transition-colors">
            <ImageIcon className="text-blue-600 w-8 h-8" />
          </div>
          <h3 className="text-xl font-playfair font-bold text-gray-800 text-center">3D Memory Gallery</h3>
          <p className="text-gray-600 text-center text-sm mt-2">Spin through our favorite moments</p>
        </button>
      </div>

      {/* Easter Egg Trigger */}
      <button 
        onClick={() => setActiveModal('EASTEREGG')}
        className="fixed bottom-4 right-4 text-yellow-300 opacity-50 hover:opacity-100 hover:scale-125 transition-all z-50 p-2"
      >
        <Star size={24} fill="currentColor" />
      </button>
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#004d00]">
      <Decorations />
      
      {/* Persistent Music Control */}
      {view !== 'LOGIN' && (
        <MusicController musicState={musicState} onToggle={handleMusicToggle} />
      )}

      {/* Main Content Areas */}
      {view === 'LOGIN' && renderLogin()}
      {view === 'WELCOME' && renderWelcome()}
      {view === 'MAIN' && renderMain()}

      {/* Modals */}
      {activeModal === 'MESSAGE' && (
        <ModalWrapper title="A Letter for You 💌" onClose={() => setActiveModal('NONE')}>
           <div className="font-dancing text-xl md:text-2xl leading-loose text-gray-800 whitespace-pre-wrap">
             <TypingEffect text={BIRTHDAY_MESSAGE} speed={30} cursorColor="black" />
           </div>
        </ModalWrapper>
      )}

      {activeModal === 'PLAYLIST' && (
        <ModalWrapper title="Festive Beats 🎵" onClose={() => setActiveModal('NONE')}>
          <div className="space-y-4">
            {PLAYLIST.map(song => (
              <div key={song.id} className={`flex items-center justify-between p-4 rounded-xl border transition-all ${currentSongId === song.id ? 'bg-red-50 border-red-200 shadow-md' : 'bg-white border-gray-100 hover:border-gray-300'}`}>
                <div>
                  <h4 className="font-bold text-gray-800">{song.title}</h4>
                  <p className="text-sm text-gray-500">{song.artist}</p>
                  <p className="text-xs text-red-500 italic mt-1">{song.note}</p>
                </div>
                <button 
                  onClick={() => toggleSong(song)}
                  className={`p-3 rounded-full ${currentSongId === song.id ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {currentSongId === song.id ? <Pause size={20} /> : <Play size={20} />}
                </button>
              </div>
            ))}
          </div>
        </ModalWrapper>
      )}

      {activeModal === 'GALLERY' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md">
           <button 
            onClick={() => setActiveModal('NONE')} 
            className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white z-50"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="w-full max-w-5xl px-4">
             <ThreeDCarousel photos={GALLERY_PHOTOS} />
          </div>
        </div>
      )}

      {activeModal === 'EASTEREGG' && (
        <ModalWrapper title="Secret Star 🌟" onClose={() => setActiveModal('NONE')}>
          <div className="text-center p-8">
            <div className="text-6xl mb-4">🎄🎁🎂</div>
            <h3 className="text-2xl font-bold font-playfair mb-4">You found the secret!</h3>
            <p className="text-lg">
              Just wanted to say one more time: You are a gift to the world.
              <br/>
              Have the most magical day ever!
            </p>
          </div>
        </ModalWrapper>
      )}

    </div>
  );
};

export default App;