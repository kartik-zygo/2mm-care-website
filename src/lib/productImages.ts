// Eagerly imports any product images that exist under src/assets/products/**
// Drop image files matching each product's `imagePath` (see src/data/products.ts)
// into src/assets/products/<category>/<slug>.<ext> and they will appear automatically.
const modules = import.meta.glob('/src/assets/products/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const lookup = new Map<string, string>();
for (const [path, url] of Object.entries(modules)) {
  const withoutExt = path.replace(/\.[^/.]+$/, '');
  const key = withoutExt.replace('/src/assets', '');
  lookup.set(key, url);
}

/**
 * Resolve a product's `imagePath` (e.g. "/products/chimneys/trie-luxe-3d.jpg")
 * to its bundled URL, ignoring the file extension. Returns undefined if the
 * image hasn't been added yet.
 */
export function resolveProductImage(imagePath: string): string | undefined {
  const withoutExt = imagePath.replace(/\.[^/.]+$/, '');
  return lookup.get(withoutExt);
}
