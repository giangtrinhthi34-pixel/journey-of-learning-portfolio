const pointers = import.meta.glob<{ url: string }>("/src/assets/docs/**/*.asset.json", {
  eager: true,
  import: "default",
});

const byName = new Map(
  Object.entries(pointers).map(([path, pointer]) => [
    path.slice(path.lastIndexOf("/") + 1, -".asset.json".length),
    pointer.url,
  ]),
);

/** URL of an uploaded document, page preview or figure, looked up by file name. */
export function asset(name: string): string {
  const url = byName.get(name);
  if (!url) throw new Error(`Missing asset: ${name}`);
  return url;
}

export const pageImage = (slug: string, page: number) =>
  asset(`${slug}-trang-${String(page).padStart(2, "0")}.webp`);
