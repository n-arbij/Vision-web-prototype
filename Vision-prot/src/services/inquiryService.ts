export type InterestLevel = 'Pre-School' | 'Primary' | 'Junior High';

export interface InquiryPayload {
  parentName: string;
  phone: string;
  email: string;
  childName: string;
  level: InterestLevel;
  message: string;
  /** Invisible honeypot field; must remain empty for genuine submissions */
  websiteTrap: string;
  /** Timestamp when the form mounted, used for basic bot-speed filtering */
  formLoadedAt: number;
}

export interface InquiryResult {
  ok: boolean;
  referenceId?: string;
  errorMessage?: string;
}

/**
 * Pluggable inquiry submission service.
 *
 * TODO: Replace the simulated transport below with the school's chosen
 * backend endpoint, Formspree form ID, or EmailJS/SMTP relay before launch.
 */
export async function submitSchoolInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  // Basic spam check 1: honeypot filled by automated script
  if (payload.websiteTrap.trim().length > 0) {
    return {
      ok: false,
      errorMessage:
        'Your submission was flagged as automated traffic. Please refresh the page and enter your details manually, or call 0723 424 102.',
    };
  }

  // Basic spam check 2: impossibly fast submission (< 1.5s from form mount)
  const elapsedMs = Date.now() - payload.formLoadedAt;
  if (elapsedMs < 1500) {
    return {
      ok: false,
      errorMessage:
        'Please take a moment to review your child’s details before sending the enquiry.',
    };
  }

  // TODO: Wire live endpoint here, e.g.:
  // const response = await fetch('https://api.visioners-school.co.ke/inquiries', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     parentName: payload.parentName,
  //     phone: payload.phone,
  //     email: payload.email,
  //     childName: payload.childName,
  //     level: payload.level,
  //     message: payload.message,
  //   }),
  // });
  // if (!response.ok) throw new Error('Request failed');

  await new Promise((resolve) => window.setTimeout(resolve, 450));

  const referenceId = `VSK-${Math.floor(100000 + Math.random() * 900000)}`;
  return {
    ok: true,
    referenceId,
  };
}
