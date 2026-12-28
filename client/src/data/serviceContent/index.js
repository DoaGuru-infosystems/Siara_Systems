const contentModules = import.meta.glob("./*.js");

/**
 * Slugs of services that have dedicated SEO content files.
 * Computed from file names without eagerly importing all content modules.
 */
export const readyServiceSlugs = Object.keys(contentModules)
  .map((filePath) => filePath.replace(/^\.\//, "").replace(/\.js$/, ""))
  .filter((slug) => slug !== "index")
  .sort();

export const isServiceReady = (slug) => readyServiceSlugs.includes(slug);

/**
 * Dynamically load a ready service's content module (code-split chunk).
 * Returns null if the service does not have a dedicated content file yet.
 */
export async function loadServiceContent(slug) {
  const loader = contentModules[`./${slug}.js`];
  if (!loader) return null;
  const mod = await loader();
  return mod.default || null;
}
