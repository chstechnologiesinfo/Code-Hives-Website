import { useState, useEffect, type FormEvent } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { COURSES } from '../data/programData';

interface ApplyModalProps {
  isOpen: boolean;
  defaultCourse: string;
  onClose: () => void;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  college: string;
  course: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]{1,59}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'name':
      if (!trimmed) return 'Full name is required.';
      if (trimmed.length < 2) return 'Enter at least 2 characters.';
      if (!NAME_REGEX.test(trimmed)) {
        return 'Use letters, spaces, periods, hyphens, or apostrophes only.';
      }
      return undefined;

    case 'email':
      if (!trimmed) return 'Email address is required.';
      if (!EMAIL_REGEX.test(trimmed)) {
        return 'Enter a valid email address (e.g. you@university.edu).';
      }
      return undefined;

    case 'phone': {
      if (!trimmed) return 'Phone number is required.';
      const digitsOnly = trimmed.replace(/[\s()-]/g, '');
      if (!/^\+?\d{10,15}$/.test(digitsOnly)) {
        return 'Enter a valid 10 to 15 digit phone number.';
      }
      return undefined;
    }

    case 'college':
      if (!trimmed) return 'University or graduation year is required.';
      if (trimmed.length < 3 || !/[A-Za-z]/.test(trimmed)) {
        return 'Enter your university or degree details (at least 3 characters).';
      }
      return undefined;

    case 'course':
      if (!COURSES.some((c) => c.title === value)) {
        return 'Please select a valid certification track.';
      }
      return undefined;

    default:
      return undefined;
  }
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(values) as (keyof FormValues)[]).forEach((key) => {
    const err = validateField(key, values[key]);
    if (err) errors[key] = err;
  });
  return errors;
}

export function ApplyModal({
  isOpen,
  defaultCourse,
  onClose,
}: ApplyModalProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    college: '',
    course: defaultCourse || COURSES[0].title,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setValues((prev) => ({
        ...prev,
        course: defaultCourse || COURSES[0].title,
      }));
    }
  }, [defaultCourse, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, value),
      }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateAll(values);
    setErrors(nextErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      college: true,
      course: true,
    });

    const firstInvalidKey = (Object.keys(nextErrors) as (keyof FormValues)[])[0];
    if (firstInvalidKey) {
      const el = document.getElementById(`applicant-${firstInvalidKey}`);
      el?.focus();
      return;
    }

    setValues((prev) => ({
      ...prev,
      name: prev.name.trim(),
      email: prev.email.trim(),
      phone: prev.phone.trim(),
      college: prev.college.trim(),
    }));
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setErrors({});
    setTouched({});
    setValues({
      name: '',
      email: '',
      phone: '',
      college: '',
      course: COURSES[0].title,
    });
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={handleClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          aria-label="Close modal"
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            background: '#f1f5f9',
            border: 0,
            borderRadius: '999px',
            width: 36,
            height: 36,
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '18px 0' }}>
            <CheckCircle2
              size={52}
              color="#e31317"
              style={{ margin: '0 auto 14px' }}
            />
            <h3 id="apply-modal-title" style={{ fontSize: '1.5rem', marginBottom: 10 }}>
              Application Received!
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
              Thank you, <strong>{values.name}</strong>. Your seat request for{' '}
              <strong>{values.course}</strong> (including the mentored internship track)
              has been logged. Our admissions counselor will reach out to{' '}
              <strong>{values.email}</strong> within 24 hours.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleClose}>
              Back to Code:Hives
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">2026 Admissions</span>
            <h3 id="apply-modal-title" style={{ fontSize: '1.55rem', marginBottom: 6 }}>
              Apply for Certification &amp; Internship
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Reserve your spot in the upcoming cohort and unlock your
              guaranteed internship placement.
            </p>

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="applicant-name">Full Name</label>
                <input
                  id="applicant-name"
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  value={values.name}
                  className={errors.name ? 'input-invalid' : ''}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                />
                {errors.name && (
                  <p id="error-name" className="form-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="applicant-email">Student / Personal Email</label>
                <input
                  id="applicant-email"
                  type="email"
                  placeholder="you@university.edu"
                  value={values.email}
                  className={errors.email ? 'input-invalid' : ''}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                />
                {errors.email && (
                  <p id="error-email" className="form-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="applicant-phone">Phone / WhatsApp Number</label>
                <input
                  id="applicant-phone"
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  value={values.phone}
                  className={errors.phone ? 'input-invalid' : ''}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  onBlur={() => handleBlur('phone')}
                />
                {errors.phone && (
                  <p id="error-phone" className="form-error" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="applicant-college">University / Graduation Year</label>
                <input
                  id="applicant-college"
                  type="text"
                  placeholder="e.g. B.Tech CSE, Class of 2027"
                  value={values.college}
                  className={errors.college ? 'input-invalid' : ''}
                  aria-invalid={Boolean(errors.college)}
                  aria-describedby={errors.college ? 'error-college' : undefined}
                  onChange={(e) => handleChange('college', e.target.value)}
                  onBlur={() => handleBlur('college')}
                />
                {errors.college && (
                  <p id="error-college" className="form-error" role="alert">
                    {errors.college}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="applicant-course">Preferred Certification Track</label>
                <select
                  id="applicant-course"
                  value={values.course}
                  className={errors.course ? 'input-invalid' : ''}
                  aria-invalid={Boolean(errors.course)}
                  aria-describedby={errors.course ? 'error-course' : undefined}
                  onChange={(e) => handleChange('course', e.target.value)}
                  onBlur={() => handleBlur('course')}
                >
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title} ({c.internshipLength})
                    </option>
                  ))}
                </select>
                {errors.course && (
                  <p id="error-course" className="form-error" role="alert">
                    {errors.course}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 8 }}
              >
                Submit Application <ArrowRight size={16} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
