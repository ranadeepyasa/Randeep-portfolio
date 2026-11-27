import React, { useState, useEffect } from 'react';
import { Play, SkipForward, Volume2, Sparkles } from 'lucide-react';
import { audioManager } from '../services/audioManager';
import { personalInfo } from '../data/portfolioData';

export default function CinematicIntro({ isCinematic, onFinishIntro }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const unsubscribe = audioManager.subscribe((state) => {
      setIsPlaying(state.isPlaying);
      if (state.isPlaying) {
        setHasStarted(true);
      }
    });
    return unsubscribe;
  }, []);

  const handleStartIntro = () => {
    setHasStarted(true);
    audioManager.play();
  };

  if (!isCinematic) return null;

  return (
    <div className="fixed inset-0 z-40 pointer-events-none flex flex-col justify-between p-6 sm:p-10 transition-opacity duration-700">
      {/* Top Bar: Branding & Skip Button */}
      <div className="pointer-events-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5 bg-white/85 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200/80 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-800 font-mono">
            3D CINEMATIC INTRODUCTION
          </span>
        </div>

        <button
          onClick={onFinishIntro}
          className="flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white text-slate-800 text-xs font-semibold uppercase tracking-wider rounded-full border border-slate-200/80 shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer"
        >
          <span>Skip to Portfolio</span>
          <SkipForward size={14} />
        </button>
      </div>

      {/* Bottom Floating Action Bar: Keeps the 3D Character completely unobstructed in the center! */}
      <div className="pointer-events-auto mx-auto max-w-xl w-full text-center pb-4">
        {!isPlaying ? (
          <div className="bg-white/90 backdrop-blur-md px-6 py-4 rounded-3xl border border-slate-200/90 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-in slide-in-from-bottom duration-500">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-2xl bg-[#0F172A] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Volume2 size={20} className="text-amber-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-tight">
                  Ranadeep's 3D AI Introduction
                </h3>
                <p className="text-xs text-slate-500">
                  Natural Indian English male voice & real-time lip sync
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                onClick={handleStartIntro}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0F172A] hover:bg-slate-800 text-white rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <Play size={15} className="fill-current text-amber-400" />
                <span>Play Intro</span>
              </button>
              <button
                onClick={onFinishIntro}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
              >
                Skip
              </button>
            </div>
          </div>
        ) : (
          /* Live Synchronized Speech Caption Box */
          <div className="bg-[#0F172A]/90 backdrop-blur-md text-white p-5 rounded-3xl border border-slate-700/60 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between text-xs font-mono text-amber-400 mb-2 px-1">
              <span>SPEAKING: RANADEEP REDDY YASA</span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>AUDIO SYNCHRONIZED</span>
              </span>
            </div>
            <p className="text-sm sm:text-base font-medium text-slate-100 leading-relaxed text-left">
              "{personalInfo.spokenIntro}"
            </p>
            <div className="mt-3 flex justify-end">
              <button
                onClick={onFinishIntro}
                className="text-xs font-semibold text-amber-300 hover:text-white flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>Enter Main Portfolio</span>
                <SkipForward size={13} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
