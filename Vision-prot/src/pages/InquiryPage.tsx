import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SCHOOL_INFO } from '../data/school';
import { usePageMeta, useRouter } from '../router/useRouter';
import { submitSchoolInquiry, type InterestLevel } from '../services/inquiryService';
import './InquiryPage.css';

interface FormValues {
  parentName: string;
  phone: string;
  email: string;
  childName: string;
  level: InterestLevel | '';
  message: string;
  websiteTrap: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getInitialLevel(search: string): InterestLevel | '' {
  const params = new URLSearchParams(search);
  const level = params.get('level');
  if (level === 'Pre-School' || level === 'Primary' || level === 'Junior High') {
    return level;
  }
  return '';
}

function getInitialMessage(search: string): string {
  const params = new URLSearchParams(search);
  if (params.get('visit') === '1') {
    return 'I would like to book a morning visit to tour the school along Kandisi Road.';
  }
  return '';
}

function validateField(name: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();

  switch (name) {
    case 'parentName':
      if (trimmed.length < 2) {
        return 'Enter the parent or guardian’s full name (at least 2 characters).';
      }
      return undefined;

    case 'phone': {
      const digits = trimmed.replace(/[\s\-()]/g, '');
      if (!/^\+?\d{9,15}$/.test(digits)) {
        return 'Enter a reachable Kenyan or international phone number, such as 0723 424 102 or +254 723 424 102.';
      }
      return undefined;
    }

    case 'email':
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return 'Enter a valid email address with an @ and domain, such as parent@example.com.';
      }
      return undefined;

    case 'childName':
      if (trimmed.length < 2) {
        return 'Enter your child’s first or full name so we can prepare for the right age group.';
      }
      return undefined;

    case 'level':
      if (trimmed !== 'Pre-School' && trimmed !== 'Primary' && trimmed !== 'Junior High') {
        return 'Select Pre-School, Primary, or Junior High.';
      }
      return undefined;

    case 'message':
      if (trimmed.length < 10) {
        return 'Add at least 10 characters telling us your child’s grade, questions, or preferred visit day.';
      }
      return undefined;

    default:
      return undefined;
  }
}

export function InquiryPage() {
  usePageMeta(
    'Enquire & Book a Visit | Visioners School Kandisi',
    'Send an admissions enquiry or book a school tour at Visioners School Kandisi along Kandisi Road, Ongata Rongai.',
  );

  const { search } = useRouter();
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const [values, setValues] = useState<FormValues>(() => ({
    parentName: '',
    phone: '',
    email: '',
    childName: '',
    level: getInitialLevel(search),
    message: getInitialMessage(search),
    websiteTrap: '',
  }));

  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, nextValue) }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const fieldsToCheck: Array<keyof FormValues> = [
      'parentName',
      'phone',
      'email',
      'childName',
      'level',
      'message',
    ];

    const nextErrors: FormErrors = {};
    const nextTouched: Partial<Record<keyof FormValues, boolean>> = {};

    for (const field of fieldsToCheck) {
      nextTouched[field] = true;
      const err = validateField(field, values[field]);
      if (err) nextErrors[field] = err;
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = fieldsToCheck.find((f) => nextErrors[f]);
      if (firstInvalid) {
        document.getElementById(`field-${firstInvalid}`)?.focus();
      }
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitSchoolInquiry({
        parentName: values.parentName.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        childName: values.childName.trim(),
        level: values.level as InterestLevel,
        message: values.message.trim(),
        websiteTrap: values.websiteTrap,
        formLoadedAt: mountedAtRef.current,
      });

      if (!result.ok) {
        setSubmitError(
          result.errorMessage ??
            'The enquiry could not be sent right now. Check your connection and try again, or call 0723 424 102.',
        );
        return;
      }

      setSubmittedRefId(result.referenceId ?? 'VSK-RECEIVED');
    } catch {
      setSubmitError(
        'Your network connection interrupted sending. Check your signal and submit again, or call 0723 424 102.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    mountedAtRef.current = Date.now();
    setSubmittedRefId(null);
    setSubmitError(null);
    setTouched({});
    setErrors({});
    setValues({
      parentName: '',
      phone: '',
      email: '',
      childName: '',
      level: '',
      message: '',
      websiteTrap: '',
    });
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1 className="page-banner__title">Enquire or book a school visit.</h1>
          <p className="page-banner__lead">
            Tell us about your child and what you would like to know.{' '}
            <span>{SCHOOL_INFO.responseTimeNote}</span>
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container inquiry-layout">
          <div>
            {submittedRefId ? (
              <div className="inquiry-status inquiry-status--success" role="status">
                <h2>Enquiry sent to our school office</h2>
                <p>
                  Thank you, <strong>{values.parentName}</strong>. Our office has received your
                  enquiry for <strong>{values.childName}</strong> ({values.level}) under reference{' '}
                  <strong>{submittedRefId}</strong>.
                </p>
                <p>
                  We will contact you on <strong>{values.phone}</strong> or{' '}
                  <strong>{values.email}</strong> within one school day. If you prefer to speak
                  immediately, call{' '}
                  <a href={SCHOOL_INFO.phones[0].href}>{SCHOOL_INFO.phones[0].display}</a>.
                </p>
                <button type="button" className="btn btn--outline-dark" onClick={resetForm}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
                {/* Honeypot spam protection — hidden from real users and assistive tech */}
                <div className="inquiry-honeypot" aria-hidden="true">
                  <label htmlFor="field-websiteTrap">Leave this field blank</label>
                  <input
                    id="field-websiteTrap"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.websiteTrap}
                    onChange={(e) => handleChange('websiteTrap', e.target.value)}
                  />
                </div>

                {submitError && (
                  <div className="inquiry-status inquiry-status--error" role="alert">
                    <strong>Submission did not go through:</strong> {submitError}
                  </div>
                )}

                <div className="inquiry-form__grid">
                  <div className="inquiry-field">
                    <label htmlFor="field-parentName">
                      Parent or guardian name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="field-parentName"
                      name="parentName"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.parentName}
                      onChange={(e) => handleChange('parentName', e.target.value)}
                      onBlur={() => handleBlur('parentName')}
                      aria-invalid={Boolean(errors.parentName)}
                      aria-describedby={errors.parentName ? 'err-parentName' : undefined}
                    />
                    {errors.parentName && (
                      <p id="err-parentName" className="inquiry-field__error" role="alert">
                        {errors.parentName}
                      </p>
                    )}
                  </div>

                  <div className="inquiry-field">
                    <label htmlFor="field-phone">
                      Phone number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="e.g. 0723 424 102"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'err-phone' : undefined}
                    />
                    {errors.phone && (
                      <p id="err-phone" className="inquiry-field__error" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="inquiry-field">
                    <label htmlFor="field-email">
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="field-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="parent@example.com"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && (
                      <p id="err-email" className="inquiry-field__error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="inquiry-field">
                    <label htmlFor="field-childName">
                      Child’s name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="field-childName"
                      name="childName"
                      type="text"
                      required
                      value={values.childName}
                      onChange={(e) => handleChange('childName', e.target.value)}
                      onBlur={() => handleBlur('childName')}
                      aria-invalid={Boolean(errors.childName)}
                      aria-describedby={errors.childName ? 'err-childName' : undefined}
                    />
                    {errors.childName && (
                      <p id="err-childName" className="inquiry-field__error" role="alert">
                        {errors.childName}
                      </p>
                    )}
                  </div>

                  <div className="inquiry-field inquiry-field--full">
                    <label htmlFor="field-level">
                      Level of interest <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="field-level"
                      name="level"
                      required
                      value={values.level}
                      onChange={(e) => handleChange('level', e.target.value)}
                      onBlur={() => handleBlur('level')}
                      aria-invalid={Boolean(errors.level)}
                      aria-describedby={errors.level ? 'err-level' : undefined}
                    >
                      <option value="">Select a school level</option>
                      <option value="Pre-School">Pre-School (Playgroup, PP1 & PP2)</option>
                      <option value="Primary">Primary (Grades 1 to 6)</option>
                      <option value="Junior High">Junior High (Grades 7 to 9)</option>
                    </select>
                    {errors.level && (
                      <p id="err-level" className="inquiry-field__error" role="alert">
                        {errors.level}
                      </p>
                    )}
                  </div>

                  <div className="inquiry-field inquiry-field--full">
                    <label htmlFor="field-message">
                      Message or preferred visit day <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="field-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Share your child’s current grade, questions about fees or transport, or a morning that works for a school visit."
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                    />
                    {errors.message && (
                      <p id="err-message" className="inquiry-field__error" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="inquiry-form__footer">
                  <button type="submit" className="btn btn--primary" disabled={submitting}>
                    {submitting ? 'Sending enquiry...' : 'Send enquiry'}
                  </button>
                  <p className="inquiry-form__note">{SCHOOL_INFO.responseTimeNote}</p>
                </div>
              </form>
            )}
          </div>

          <aside className="inquiry-sidebar" aria-label="Direct school contact details and location map">
            <h2 className="inquiry-sidebar__heading">Contact the office directly</h2>
            <p className="inquiry-sidebar__sub">
              Prefer a quick phone call before visiting? Reach our school office Monday to Friday.
            </p>

            <dl className="inquiry-sidebar__details">
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={SCHOOL_INFO.phones[0].href}>{SCHOOL_INFO.phones[0].display}</a>
                  <br />
                  <a href={SCHOOL_INFO.phones[1].href}>{SCHOOL_INFO.phones[1].display}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${SCHOOL_INFO.email}`}>{SCHOOL_INFO.email}</a>
                </dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{SCHOOL_INFO.location}</dd>
              </div>
              <div>
                <dt>Visiting hours</dt>
                <dd>{SCHOOL_INFO.visitingHours}</dd>
              </div>
            </dl>

            <div className="inquiry-map-placeholder">
              <p className="inquiry-map-placeholder__title">[PLACEHOLDER] Kandisi Road School Map</p>
              <p className="inquiry-map-placeholder__desc">
                Drop in the verified Google Maps embed for Visioners School Kandisi, Ongata Rongai.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
