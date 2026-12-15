import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { audioManager } from '../services/audioManager';

export default function VoiceController({ compact = false }) {
  const [audioState, setAudioState] = useState({
    isPlaying: false,
    isMuted: false,
    currentTime: 0,
    duration: 0,
  });

  useEffect(() => {
    const unsubscribe = audioManager.subscribe((state) => {
      setAudioState(state);
    });
    return unsubscribe;
  }, []);

  const handleToggle = () => {
    audioManager.toggle();
  };

  const handleReplay = () => {
    audioManager.replay();
  };

  const handleMute = () => {
    audioManager.toggleMute();
  };

  const progressPercent = audioState.duration > 0
    ? (audioState.currentTime / audioState.duration) * 100
    : 0;

  if (compact) {
    return (
      <div className="flex items-center gap-1.5 sm:gap-2 bg-[#0F172A] dark:bg-slate-800 text-white px-2.5 sm:px-3 py-1.5 rounded-full shadow-lg border border-slate-700/50 dark:border-slate-600 backdrop-blur-md shrink-0 whitespace-nowrap">
        <button
          type="button"
          onClick={handleToggle}
          className="flex items-center gap-1.5 text-xs font-semibold hover:text-amber-300 transition-colors whitespace-nowrap"
          title={audioState.isPlaying ? "Pause voice intro" : "Play voice intro"}
        >
          {audioState.isPlaying ? <Pause size={14} className="fill-current shrink-0" /> : <Play size={14} className="fill-current shrink-0" />}
          <span className="xl:hidden">{audioState.isPlaying ? "Pause" : "Voice"}</span>
          <span className="hidden xl:inline">{audioState.isPlaying ? "Pause Intro" : "AI Voice Intro"}</span>
        </button>

        {audioState.isPlaying && (
          <div className="flex items-center gap-0.5 h-3 px-1">
            <span className="w-0.5 h-full bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
            <span className="w-0.5 h-full bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
            <span className="w-0.5 h-full bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
          </div>
        )}

        <button
          type="button"
          onClick={handleMute}
          className="text-slate-400 hover:text-white p-1 rounded-full transition-colors shrink-0"
          title={audioState.isMuted ? "Unmute" : "Mute"}
          aria-label={audioState.isMuted ? "Unmute audio" : "Mute audio"}
        >
          {audioState.isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col sm:flex-row items-center gap-3 bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-200/80 shadow-md transition-all hover:shadow-lg">
      <div className="flex items-center gap-3 w-full sm:w-auto justify-between">
        <button
          onClick={handleToggle}
          className="flex items-center gap-2.5 px-4 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95 shadow-sm"
        >
          {audioState.isPlaying ? (
            <>
              <Pause size={16} className="fill-current text-amber-400" />
              <span>Pause Intro</span>
            </>
          ) : (
            <>
              <Play size={16} className="fill-current text-amber-400" />
              <span>Listen to Intro</span>
            </>
          )}
        </button>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleReplay}
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            title="Replay from start"
          >
            <RotateCcw size={16} />
          </button>

          <button
            onClick={handleMute}
            className={`p-2 rounded-lg transition-colors ${audioState.isMuted ? 'text-rose-500 bg-rose-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            title={audioState.isMuted ? "Unmute" : "Mute"}
          >
            {audioState.isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </div>

      {/* Progress & Waveform */}
      <div className="flex items-center gap-2.5 w-full sm:w-44 pt-1 sm:pt-0">
        <div className="flex-1 bg-slate-200 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-[#0F172A] h-full transition-all duration-150 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500 min-w-8">
          {audioState.isPlaying ? (
            <div className="flex items-end gap-0.5 h-3.5">
              <span className="w-1 bg-emerald-500 rounded-full animate-pulse" style={{ height: '60%' }}></span>
              <span className="w-1 bg-emerald-500 rounded-full animate-pulse" style={{ height: '100%', animationDelay: '100ms' }}></span>
              <span className="w-1 bg-emerald-500 rounded-full animate-pulse" style={{ height: '75%', animationDelay: '200ms' }}></span>
            </div>
          ) : (
            <span className="text-slate-400">Ready</span>
          )}
        </div>
      </div>
    </div>
  );
}
