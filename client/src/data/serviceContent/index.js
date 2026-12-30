const contentModules = import.meta.glob("./*/*.js");

// slug -> loader. The slug is the file name only (the folder is the division).
const loaders = {};
Object.keys(contentModules).forEach((filePath) => {
  const slug = filePath.split("/").pop().replace(/\.js$/, "");
  loaders[slug] = contentModules[filePath];
});

/**
 * Slugs of services that have dedicated SEO content files.
 * Computed from file names without eagerly importing all content modules.
 */
export const readyServiceSlugs = Object.keys(loaders).sort();

export const isServiceReady = (slug) => readyServiceSlugs.includes(slug);

/**
 * Dynamically load a ready service's content module (code-split chunk).
 * Returns null if the service does not have a dedicated content file yet.
 */
export async function loadServiceContent(slug) {
  const loader = loaders[slug];
  if (!loader) return null;
  const mod = await loader();
  return mod.default || null;
}