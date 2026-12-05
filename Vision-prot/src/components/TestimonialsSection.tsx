import { TESTIMONIALS } from '../data/school';
import './TestimonialsSection.css';

export function TestimonialsSection() {
  const lead = TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[0];
  const secondary = TESTIMONIALS.filter((t) => t.id !== lead.id);

  return (
    <section className="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="testimonials__header">
          <h2 id="testimonials-heading" className="section-heading">
            Voices from our school community
          </h2>
          <p className="testimonials__intro">
            What parents and school leadership share about daily life along Kandisi Road.
          </p>
        </div>

        <div className="testimonials__grid">
          <blockquote className="testimonials__lead">
            <p className="testimonials__lead-quote">&ldquo;{lead.quote}&rdquo;</p>
            <footer className="testimonials__author">
              <strong>{lead.name}</strong>
              <span>{lead.role}</span>
            </footer>
          </blockquote>

          <div className="testimonials__list">
            {secondary.map((item) => (
              <blockquote key={item.id} className="testimonials__item">
                <p className="testimonials__item-quote">&ldquo;{item.quote}&rdquo;</p>
                <footer className="testimonials__author">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
