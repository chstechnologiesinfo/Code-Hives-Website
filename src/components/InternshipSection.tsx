import { ArrowRight, Check } from 'lucide-react';
import standOutBlueImg from '../assets/images/stand-out-blue.jpg';
import leadFormationImg from '../assets/images/lead-formation.jpg';
import cohort2026Img from '../assets/images/cohort-2026.jpg';

interface InternshipSectionProps {
  onApplyClick: (defaultCourse?: string) => void;
}

const TRACKS = [
  {
    id: 'stand-out',
    badge: 'Career Differentiation',
    title: 'Stand Out From the Crowd',
    desc: 'Thousands of graduates hold generic degrees.',
    image: standOutBlueImg,
    alt: 'Blue 3D figure stepping out from a line of gray figures',
    points: ['Production GitHub contributions', 'Verified technical assessment'],
  },
  {
    id: 'lead-pack',
    badge: 'Capstone Leadership',
    title: 'Lead Agile Student Squads',
    desc: 'Go beyond solo coding. Rotate as sprint lead and conduct peer code reviews.',
    image: leadFormationImg,
    alt: 'Blue 3D figure leading a V-formation of team members',
    points: ['Cross-functional team sprints', 'Executive Demo Day pitch'],
  },
  {
    id: 'cohort-2026',
    badge: '2026 Intake Open',
    title: 'Your 2026 Career Runway',
    desc: 'Join our upcoming 2026 cohorts with flexible evening schedules.',
    image: cohort2026Img,
    alt: 'Student walking forward along a bold crimson 2026 pathway',
    points: ['Spring, Summer & Fall cohorts', 'Pre-placement offer pathways'],
  },
];

export function InternshipSection({ onApplyClick }: InternshipSectionProps) {
  return (
    <section id="internships" className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            flexWrap: 'wrap',
            marginBottom: 32,
          }}
        >
          <div style={{ flex: '1 1 360px', minWidth: 0 }}>
            <span className="eyebrow eyebrow-cobalt">
              Student Internship Ecosystem
            </span>
            <h2
              className="section-title"
              style={{
                marginBottom: 0,
                fontSize: 'clamp(1.65rem, 2.9vw, 2.4rem)',
              }}
            >
              Don&apos;t Just Learn—Lead, Ship, and Get Hired
            </h2>
          </div>

          <button
            type="button"
            className="btn btn-cobalt"
            style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
            onClick={() => onApplyClick()}
          >
            Apply for 2026 Internship Cohort <ArrowRight size={16} />
          </button>
        </div>

        <div className="internship-grid">
          {TRACKS.map((track) => (
            <article key={track.id} className="visual-feature-card">
              <div className="visual-feature-img">
                <img src={track.image} alt={track.alt} />
              </div>
              <div className="visual-feature-body">
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--brand-cobalt)',
                  }}
                >
                  {track.badge}
                </span>
                <h3 style={{ fontSize: '1.3rem' }}>{track.title}</h3>
                <p
                  style={{
                    fontSize: '0.93rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                  }}
                >
                  {track.desc}
                </p>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '8px 0 0',
                    display: 'grid',
                    gap: 8,
                    fontSize: '0.88rem',
                    fontWeight: 500,
                  }}
                >
                  {track.points.map((pt) => (
                    <li
                      key={pt}
                      style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                    >
                      <Check size={16} color="#2563eb" /> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
