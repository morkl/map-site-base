export function getIconOffset(entry, entries) {
  // This example assumes the spritesheet is in ID order, which may well not be the case
  return [64 * entries.slice().findIndex((x) => x.id === entry.id), 0];
}
