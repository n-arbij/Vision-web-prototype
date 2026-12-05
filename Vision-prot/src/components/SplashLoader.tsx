import { useEffect, useState } from 'react';
import { SCHOOL_INFO } from '../data/school';
import { SchoolLogo } from './SchoolLogo';
import './SplashLoader.css';

const SESSION_KEY = 'visioners_intro_seen_v1';

interface SplashLoaderProps {
  onComplete: () => void;
}

export function SplashLoader({ onComplete }: SplashLoaderProps) {
  const [phase, setPhase] = useState<'active' | 'flowing' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    return reduced || seen ? 'done' : 'active';
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete();
      return;
    }

    // Refined 1.85s orchestrated sequence: reveal -> flow upward into hero header -> complete
    const flowTimer = window.setTimeout(() => {
      setPhase('flowing');
    }, 1150);

    const finishTimer = window.setTimeout(() => {
      window.sessionStorage.setItem(SESSION_KEY, '1');
      setPhase('done');
      onComplete();
    }, 1900);

    return () => {
      window.clearTimeout(flowTimer);
      window.clearTimeout(finishTimer);
    };
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`splash-loader splash-loader--${phase}`}
      role="status"
      aria-label={`Welcome to ${SCHOOL_INFO.name}`}
    >
      <div className="splash-loader__backdrop" aria-hidden="true" />
      <div className="splash-loader__stage">
        <div className="splash-loader__brand">
          <SchoolLogo tone="light" />
        </div>
        <div className="splash-loader__rule" aria-hidden="true" />
        <p className="splash-loader__sub">
          Kandisi Road · Ongata Rongai · Pre-School to Junior High
        </p>
      </div>
    </div>
  );
}
