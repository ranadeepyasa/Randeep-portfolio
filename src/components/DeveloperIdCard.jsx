import React, { useRef, useState } from 'react';
import { personalInfo } from '../data/portfolioData';

export default function DeveloperIdCard() {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('');
  const [glare, setGlare] = useState('');

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    setGlare(`radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 80%)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare('');
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Lanyard Strap & Metal Clip */}
      <div className="flex flex-col items-center z-10 -mb-3 pointer-events-none">
        <div className="w-12 h-14 bg-gradient-to-b from-[#0F172A] to-[#1E293B] rounded-t-sm shadow-md flex items-center justify-center">
          <span className="text-[8px] font-mono font-bold text-slate-300 tracking-wider">DEV ID</span>
        </div>
        <div className="w-8 h-4 bg-slate-400 rounded-sm shadow-xs border border-slate-300 -mt-1"></div>
        <div className="w-3 h-5 bg-slate-500 rounded-full border border-slate-600 -mt-1"></div>
      </div>

      {/* Interactive 3D Holographic Card */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform,
          transition: 'transform 0.15s ease-out',
        }}
        className="w-72 sm:w-80 bg-white rounded-3xl p-6 shadow-2xl border border-slate-200/90 relative overflow-hidden select-none cursor-pointer"
      >
        {/* Holographic Glare Overlay */}
        <div
          className="absolute inset-0 pointer-events-none rounded-3xl transition-opacity duration-200"
          style={{ background: glare, mixBlendMode: 'overlay' }}
        />

        {/* Lanyard punch hole */}
        <div className="w-8 h-2.5 bg-slate-200 rounded-full mx-auto mb-4 border border-slate-300/80"></div>

        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#0F172A] text-white flex items-center justify-center text-xs font-bold">
              RY
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-900 tracking-wider uppercase">DEVELOPER ID</p>
              <p className="text-[9px] text-slate-400 font-medium">PORTFOLIO · 2024–2028</p>
            </div>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100 animate-pulse"></span>
        </div>

        {/* Portrait Photo */}
        <div className="w-36 h-44 mx-auto rounded-2xl overflow-hidden border-2 border-slate-100 shadow-md mb-4 bg-slate-100 relative group">
          <img
            src={personalInfo.photoUrl}
            alt={personalInfo.name}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl"></div>
        </div>

        {/* Name & Title */}
        <div className="text-center mb-4">
          <h3 className="font-extrabold text-base text-slate-900 tracking-tight">
            {personalInfo.name.toUpperCase()}
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            AI & Machine Learning · Full Stack
          </p>
        </div>

        {/* ID Details Grid */}
        <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 rounded-xl p-2.5 mb-4 border border-slate-100">
          <div>
            <p className="text-[9px] text-slate-400 uppercase font-semibold">ID NO</p>
            <p className="text-[11px] font-mono font-bold text-slate-800">RY-0024</p>
          </div>
          <div>
            <p className="text-[9px] text-slate-400 uppercase font-semibold">DEPT</p>
            <p className="text-[11px] font-bold text-slate-800">AI & ML</p>
          </div>
          <div>
            <p className="text-[9px] text-slate-400 uppercase font-semibold">BATCH</p>
            <p className="text-[11px] font-bold text-slate-800">2028</p>
          </div>
        </div>

        {/* Barcode & Signature */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex gap-0.5 h-7 items-end">
            {[4, 2, 5, 1, 3, 2, 4, 1, 5, 2, 3, 1, 4, 2, 5, 3, 2, 4, 1, 3, 5, 2].map((height, i) => (
              <div
                key={i}
                className="w-1 bg-slate-800 rounded-xs"
                style={{ height: `${height * 5}px` }}
              />
            ))}
          </div>
          <span className="font-serif italic text-xs text-slate-400 select-none">
            Ranadeep R.
          </span>
        </div>
      </div>
    </div>
  );
}
