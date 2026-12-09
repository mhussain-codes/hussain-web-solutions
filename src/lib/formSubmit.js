const OWNER_EMAIL = 'hussainxwebsolutions@gmail.com';
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function submitFormSubmit(payload, { timeoutMs = 35000, attempts = 2 } = {}) {
  const submissionId = payload['Submission ID'] || (
    globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`
  );
  const body = {
    _captcha: 'false',
    _template: 'table',
    ...payload,
    'Submission ID': submissionId,
  };

  let lastError = null;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.success === true || result.success === 'true')) {
        return { ok: true, result, submissionId };
      }
      const message = result.message || `FormSubmit returned ${response.status}`;
      lastError = new Error(message);
      // Activation and validation failures will not be fixed by an immediate retry.
      if (/activat|valid|email address|form should post|web server/i.test(message)) break;
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timeout);
    }
    if (attempt < attempts) await wait(1200);
  }

  return { ok: false, error: lastError, submissionId };
}
