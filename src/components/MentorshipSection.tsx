import { Users, Code2, Award } from 'lucide-react';
import mentorshipPanelImg from '../assets/images/mentorship-panel.jpg';

const MENTORSHIP_FEATURES = [
  {
    icon: Users,
    title: 'Weekly Live Panel Reviews',
    desc: 'Present your sprint progress directly to senior engineers and hiring leads in small-group critique sessions.',
  },
  {
    icon: Code2,
    title: '1-on-1 Architecture & Portfolio Audits',
    desc: 'Get line-by-line feedback on your React components, APIs, or Figma systems so your work meets production standards.',
  },
  {
    icon: Award,
    title: 'Mock Interviews & Hiring Referrals',
    desc: 'Graduate with resume workshops, technical interview prep, and direct introductions to our partner network.',
  },
];

export function MentorshipSection() {
  return (
    <section id="mentorship" className="section section-dark">
      <div className="container mentorship-grid">
        <div className="mentorship-image-wrap">
          <img
            src={mentorshipPanelImg}
            alt="Silhouettes of five mentors and students in front of illuminated panels"
          />
        </div>

        <div>
          <span className="eyebrow eyebrow-dark">Live Industry Mentorship</span>
          <h2 className="section-title">
            Guided by Practitioners Who Actually Build &amp; Hire
          </h2>

          <div className="mentorship-points">
            {MENTORSHIP_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="mentorship-point">
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: 'rgba(200, 245, 38, 0.14)',
                      color: 'var(--brand-lime)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>
                      {item.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.92rem',
                        color: 'var(--text-on-dark-muted)',
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
