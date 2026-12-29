// a post's length in words, counted from its source: imports, tags and link targets don't count
export function words(body: string) {
  const n = body
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return `${n.toLocaleString('en-US')} words`;
}
