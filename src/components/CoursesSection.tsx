import { Clock, Briefcase, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { COURSES } from '../data/programData';
import verifiedWorkspaceImg from '../assets/images/verified-workspace.jpg';

interface CoursesSectionProps {
  onApplyClick: (defaultCourse?: string) => void;
}

export function CoursesSection({ onApplyClick }: CoursesSectionProps) {
  return (
    <section id="courses" className="section" style={{ background: '#ffffff' }}>
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Verified Certification Tracks</span>
          <h2 className="section-title">
            Certification Courses Built Around Real Internships
          </h2>
          <p className="section-subtitle">
            Every track combines structured technical mastery with a guaranteed
            mentored internship—so your resume shows both verified credentials
            and real production output.
          </p>
        </div>

        <div className="courses-layout">
          <div className="courses-grid">
            {COURSES.map((course) => (
              <article key={course.id} className="course-card">
                <div className="course-card-media">
                  <img src={course.image} alt={course.title} />
                </div>

                <div className="course-card-body">
                  <div>
                    <h3 className="course-title" style={{ marginTop: 0, marginBottom: 0 }}>
                      {course.title}
                    </h3>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 6,
                        marginTop: 14,
                      }}
                    >
                      {course.skills.map((skill) => (
                        <span
                          key={skill}
                          style={{
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            padding: '4px 10px',
                            borderRadius: 6,
                            background: '#f8fafc',
                            border: '1px solid var(--border-light)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="course-meta">
                      <span>
                        <Clock size={14} /> {course.duration}
                      </span>
                      <span>
                        <Briefcase size={14} /> {course.internshipLength}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ width: '100%', marginTop: 14 }}
                      onClick={() => onApplyClick(course.title)}
                    >
                      Enroll &amp; Claim Internship <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="course-spotlight-card">
            <img
              src={verifiedWorkspaceImg}
              alt="Collaborative workspace forming a verified checkmark on red background"
            />
            <div className="course-spotlight-body">
              <h3 style={{ fontSize: '1.35rem', marginBottom: 10 }}>
                The Verified Advantage
              </h3>
              <p
                style={{
                  fontSize: '0.94rem',
                  color: 'rgba(255,255,255,0.9)',
                  marginBottom: 18,
                  lineHeight: 1.65,
                }}
              >
                Employers don&apos;t just want course completions—they want proof
                you can collaborate in a real workspace.
              </p>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 22px',
                  display: 'grid',
                  gap: 10,
                  fontSize: '0.9rem',
                }}
              >
                <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={16} /> Weekly agile standups &amp; Git PRs
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={16} /> Official Internship Completion Letter
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={16} /> Verified Code:HiveS Digital Badge
                </li>
              </ul>
              <button
                type="button"
                className="btn btn-lime"
                style={{ width: '100%' }}
                onClick={() => onApplyClick()}
              >
                Reserve Your Seat
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
