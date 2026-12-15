import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

// Scroll distance (in pixels) before the floating Back to Top button appears
const SCROLL_THRESHOLD_PX = 300;

/**
 * Floating BackToTop button that becomes visible once the user scrolls past 300px
 * and smoothly returns the viewport to the top on click.
 */
export default function BackToTop() {
  // Tracks whether the window has scrolled past SCROLL_THRESHOLD_PX
  const [isVisible, setIsVisible] = useState(false);

  // Attach passive scroll listener to toggle button visibility efficiently
  useEffect(() => {
    const handleScroll = () => {
      // Show button when scrolled >= 300px; hide again near top of page
      setIsVisible(window.scrollY >= SCROLL_THRESHOLD_PX);
    };

    // Sync initial scroll position on mount
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Event handler to smoothly scroll the browser viewport back to the top
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-40 inline-flex items-center gap-2 px-3.5 py-3 sm:px-4 sm:py-3 rounded-full bg-[#0F172A] dark:bg-amber-400 text-white dark:text-slate-950 border border-slate-700/60 dark:border-amber-300 shadow-lg hover:bg-slate-800 dark:hover:bg-amber-300 active:scale-95 transition-all duration-300 ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp size={18} aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider">Top</span>
    </button>
  );
}
