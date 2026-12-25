export function language(saved: string | null, browser: string) {
  if (saved === "pt" || saved === "en") return saved;
  return /^pt(-|$)/i.test(browser) ? "pt" : "en";
}
