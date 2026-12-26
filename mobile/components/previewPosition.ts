type Size = { width: number; height: number };

export function previewPosition(
  date: Size & { left: number; top: number },
  box: Size,
  viewport: Size,
) {
  const gap = 12;
  const left = Math.min(
    date.left + date.width + gap,
    viewport.width - box.width - gap,
  );
  const below = date.top + date.height + gap;
  const top =
    below + box.height + gap <= viewport.height
      ? below
      : date.top - box.height - gap;
  return { left: Math.max(0, left), top: Math.max(0, top) };
}
