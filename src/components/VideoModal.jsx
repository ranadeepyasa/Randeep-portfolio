import React from 'react';
import { X, Download, Play, Film } from 'lucide-react';

export default function VideoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-[#0F172A] rounded-3xl overflow-hidden shadow-2xl border border-slate-700 animate-in zoom-in-95 duration-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center">
              <Film size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Ranadeep Reddy Yasa</h3>
              <p className="text-xs text-slate-400">10s 3D Animated Talking Video</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative aspect-[9/16] max-h-[65vh] w-full bg-black flex items-center justify-center">
          <video
            src="/ranadeep_animated_intro_10s.mp4"
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          />
        </div>

        {/* Footer with Download */}
        <div className="p-4 sm:p-5 bg-slate-900/90 flex items-center justify-between border-t border-slate-800">
          <span className="text-xs text-slate-400 font-mono">1080x1920 · 30 FPS · AAC</span>
          <a
            href="/ranadeep_animated_intro_10s.mp4"
            download="Ranadeep_Reddy_Yasa_3D_Intro.mp4"
            className="inline-flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold rounded-full text-xs transition-all active:scale-95 shadow-md"
          >
            <Download size={14} />
            <span>Download MP4</span>
          </a>
        </div>
      </div>
    </div>
  );
}
