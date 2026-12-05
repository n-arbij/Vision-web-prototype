import { SCHOOL_INFO } from '../data/school';
import './SchoolLogo.css';

interface SchoolLogoProps {
  /** Tone controls text/border contrast depending on header/overlay/footer surface */
  tone?: 'dark' | 'light';
  /** Optional real logo image path once supplied by the school */
  logoImageSrc?: string;
}

/**
 * Placeholder logo wordmark ("VISIONERS SCHOOL").
 * Drop-in replacement: pass `logoImageSrc="/images/logo.svg"` (or set the default below)
 * once the official crest artwork is supplied.
 */
export function SchoolLogo({ tone = 'dark', logoImageSrc }: SchoolLogoProps) {
  if (logoImageSrc) {
    return (
      <span className={`school-logo school-logo--${tone}`}>
        <img
          src={logoImageSrc}
          alt={SCHOOL_INFO.name}
          className="school-logo__img"
          width={180}
          height={40}
        />
      </span>
    );
  }

  return (
    <span className={`school-logo school-logo--${tone}`}>
      <span className="school-logo__mark" aria-hidden="true">
        V
      </span>
      <span className="school-logo__text">
        <span className="school-logo__name">{SCHOOL_INFO.shortLogoText}</span>
        <span className="school-logo__place">Kandisi · Ongata Rongai</span>
      </span>
    </span>
  );
}
