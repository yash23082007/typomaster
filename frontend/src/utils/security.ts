// CSRF Token management
let csrfToken: string | null = null;

export const setCSRFToken = (token: string): void => {
  csrfToken = token;
};

export const getCSRFToken = (): string | null => {
  return csrfToken;
};

// Rate limiting helper (client-side)
const requestCounts = new Map<string, { count: number; resetTime: number }>();

export const checkRateLimit = (key: string, maxRequests: number = 10, windowMs: number = 60000): boolean => {
  const now = Date.now();
  const record = requestCounts.get(key);

  if (!record || now > record.resetTime) {
    requestCounts.set(key, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count >= maxRequests) {
    return false;
  }

  record.count++;
  return true;
};

// Content Security Policy checker
export const checkCSP = (): boolean => {
  const meta = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
  return meta !== null;
};

// Secure redirect (prevent open redirect vulnerabilities)
export const safeRedirect = (url: string, allowedDomains: string[] = ['typomaster.com']): boolean => {
  try {
    const parsedUrl = new URL(url, window.location.origin);
    
    // Only allow same-origin or whitelisted domains
    if (parsedUrl.origin === window.location.origin) {
      return true;
    }
    
    return allowedDomains.some(domain => parsedUrl.hostname.endsWith(domain));
  } catch {
    return false;
  }
};

// Secure password strength check
export const checkPasswordStrength = (password: string): {
  score: number;
  feedback: string[];
} => {
  const feedback: string[] = [];
  let score = 0;

  if (password.length >= 8) score++;
  else feedback.push('Use at least 8 characters');

  if (password.length >= 12) score++;

  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  else feedback.push('Mix uppercase and lowercase');

  if (/\d/.test(password)) score++;
  else feedback.push('Include numbers');

  if (/[^a-zA-Z0-9]/.test(password)) score++;
  else feedback.push('Add special characters');

  return { score, feedback };
};
