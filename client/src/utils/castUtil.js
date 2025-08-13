
export const MAX_COMMENT_LEN = 400;

export function normalizeMember(row) {
  const m = row?.person ?? row ?? {};
  return {
    id: String(m.id ?? row?.id ?? ""),
    name: m.name ?? `ID ${m.id ?? ""}`,
    image: m.image?.medium ?? m.image ?? null,
    hasComment: !!m.comment,
    gender: m.gender ?? null,
    birthday: m.birthday ?? null,
    comment: m.comment ?? "",
  };
}

export function normalizeCast(cast) {
  const arr = Array.isArray(cast) ? cast : Object.values(cast ?? {});
  return arr.map(normalizeMember).filter(m => m.id);
}

export function sanitizeCommentTyping(text, max = MAX_COMMENT_LEN) {
  return (text ?? "").slice(0, max);
}

export function sanitizeCommentForSave(text) {
  return (text ?? "").trim();
}

export function formatBirthday(dateStr, locale = "he-IL") {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString(locale, { year: "numeric", month: "2-digit", day: "2-digit" });
}

export function safeImageUrl(member) {
  return member?.image ?? null;
}
