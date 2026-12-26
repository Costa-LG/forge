export function previewPosition(
  x: number,
  y: number,
  box: { width: number; height: number },
  viewport: { width: number; height: number },
) {
  const gap = 12;
  const left = Math.min(x + gap, viewport.width - box.width - gap);
  const top =
    y + box.height + 2 * gap <= viewport.height
      ? y + gap
      : y - box.height - gap;
  return { left: Math.max(0, left), top: Math.max(0, top) };
}
