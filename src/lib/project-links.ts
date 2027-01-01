export function isProjectPublished(link: string) {
  try { const url = new URL(link); return url.protocol === "https:" || url.protocol === "http:"; } catch { return false; }
}
