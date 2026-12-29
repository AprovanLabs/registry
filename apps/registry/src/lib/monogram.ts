export function monogram(name: string, seed: string): { initials: string; style: string } {
  let hue = 0;
  for (const char of seed) hue = (hue * 31 + char.charCodeAt(0)) % 360;
  const words = name.split(/[\s.]+/u).filter(Boolean);
  const initials = words.length > 1 ? `${words[0]![0]}${words[1]![0]}` : name.slice(0, 2);
  return {
    initials: initials.toUpperCase(),
    style: `background: oklch(0.96 0.03 ${hue}); border-color: oklch(0.88 0.05 ${hue}); color: oklch(0.38 0.1 ${hue})`,
  };
}
