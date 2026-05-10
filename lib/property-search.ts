const savarAreaKeywords = [
  "savar",
  "dhaka",
  "bank colony",
  "radio colony",
  "talbag",
  "noth talbag",
  "jaleshwar",
  "subhanbag",
  "raribari",
  "hemayetpur",
  "amin bazar",
  "ashulia",
  "anandapur",
  "ganda",
  "genda",
];

const normalizeSearchText = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s,/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function matchesProjectLocation(location: string, query: string, title = "") {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return true;

  const normalizedLocation = normalizeSearchText(location);
  const normalizedTitle = normalizeSearchText(title);
  const haystack = `${normalizedLocation} ${normalizedTitle}`;

  if (haystack.includes(normalizedQuery)) return true;

  if (normalizedQuery.includes("savar")) {
    return savarAreaKeywords.some((keyword) => haystack.includes(keyword));
  }

  return false;
}
