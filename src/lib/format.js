export const formatKsh = (amount) => `KSh ${Number(amount || 0).toLocaleString("en-KE")}`;

// FastAPI sends `detail` as a string, or as a list for validation errors.
export function errorMessage(data, fallback) {
  const detail = data?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && detail[0]?.msg) return detail[0].msg;
  return fallback;
}
