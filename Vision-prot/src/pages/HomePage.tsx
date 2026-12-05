import { ClosingCta } from '../components/ClosingCta';
import { EventsSection } from '../components/EventsSection';
import { HeroCarousel } from '../components/HeroCarousel';
import { MissionBand } from '../components/MissionBand';
import { PathwayBand } from '../components/PathwayBand';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { WelcomeMarquee } from '../components/WelcomeMarquee';
import { usePageMeta } from '../router/useRouter';

export function HomePage() {
  usePageMeta(
    'Visioners School Kandisi | Christian School in Ongata Rongai',
    'Visioners School Kandisi is a dynamic Christian school of excellence along Kandisi Road, Ongata Rongai, welcoming learners from Pre-School to Junior High.',
  );

  return (
    <>
      <HeroCarousel />
      <PathwayBand />
      <WelcomeMarquee />
      <MissionBand />
      <TestimonialsSection />
      <EventsSection />
      <ClosingCta />
    </>
  );
}
