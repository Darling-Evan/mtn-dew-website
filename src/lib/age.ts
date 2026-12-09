const STORAGE_KEY = "ageVerification";
const DAY_MS = 24 * 60 * 60 * 1000;

export function isAgeVerified(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return false;

    const { timestamp } = JSON.parse(stored) as { timestamp?: number };
    if (typeof timestamp === "number" && Date.now() - timestamp < DAY_MS) {
      return true;
    }

    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage may be unavailable or contain an invalid record.
  }

  return false;
}

export function rememberAgeVerification() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ timestamp: Date.now() }));
  } catch {
    // The confirmation still applies for the current visit.
  }
}
