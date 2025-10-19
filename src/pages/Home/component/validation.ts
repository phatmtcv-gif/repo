export function normalizeInteger(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num)) return null;
  const int = Math.trunc(num);
  if (int < 0) return null;
  return int;
}

const ACCEPTED_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_BYTES = 10 * 1024 * 1024; // 10MB

export function isValidFile(file: File): { ok: boolean; error?: string } {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return { ok: false, error: 'Định dạng tệp không được hỗ trợ' };
  }
  if (file.size > MAX_BYTES) {
    return { ok: false, error: 'Dung lượng tệp vượt quá 10MB' };
  }
  return { ok: true };
}


