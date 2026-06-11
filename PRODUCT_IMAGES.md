# Where to Add Product Photos

The site automatically picks up product images from `src/assets/products/`. You don't need to
touch any code — just save each photo with the **exact filename** below into the matching
category folder, and it will appear on the Products page, category pages, product detail page,
the homepage carousel, and the Smart Classes page.

## How it works

- `src/lib/productImages.ts` scans `src/assets/products/**` and matches files by name
  (ignoring the extension) against each product's `imagePath` in `src/data/products.ts`.
- Accepted formats: `.jpg`, `.jpeg`, `.png`, `.webp` (any case, e.g. `.JPG` also works).
- Until a photo is added, that product card shows a clean gradient placeholder with a category
  icon — so the site looks fine even before all photos are in place. Add photos whenever you
  have them, in any order.
- Recommended photo style (to match the AMKON brochure / havells.com look): product centered on
  a plain white or light-grey background, roughly square or 4:3, at least 800px on the longest
  side.

The four folders already exist:

```
src/assets/products/chimneys/
src/assets/products/hobs/
src/assets/products/tvs/
src/assets/products/signage/
```

---

## 1. Chimneys (8 products) → `src/assets/products/chimneys/`

| File name | Product |
|---|---|
| `trie-luxe-3d.jpg` | AMKON Trie Luxe 3D |
| `teora-prime.jpg` | AMKON Teora Prime |
| `velure-curve.jpg` | AMKON Velure Curve |
| `elvora-arc.jpg` | AMKON Elvora Arc |
| `ciel-60-curve.jpg` | AMKON Ciel-60 Curve |
| `pyra-elan-60-pyramid.jpg` | AMKON Pyra Elan-60 Pyramid |
| `hypervent-90.jpg` | AMKON Hypervent-90 |
| `linear.jpg` | AMKON Linear (Filterless BLDC) |

## 2. Hobs / Cooktops / Induction (15 products) → `src/assets/products/hobs/`

**4 Burner (7):**

| File name | Product |
|---|---|
| `4bcir-1-matt.jpg` | AMKON 4BCIR-1-Matt |
| `4bsqr-2-matt.jpg` | AMKON 4BSQR-2-Matt |
| `4bcir-3-matt.jpg` | AMKON 4BCIR-3-Matt |
| `4bcir-5-glossy.jpg` | AMKON 4BCIR-5-Glossy |
| `4bsqr-6-glossy.jpg` | AMKON 4BSQR-6-Glossy |
| `4bsqr-4-glossy.jpg` | AMKON 4BSQR-4-Glossy |
| `4bsqr-7-matt.jpg` | AMKON 4BSQR-7-Matt |

**3 Burner (7):**

| File name | Product |
|---|---|
| `3bsqr-1-matt.jpg` | AMKON 3BSQR-1-Matt |
| `3bcir-2-matt.jpg` | AMKON 3BCIR-2-Matt |
| `3bsqr-3-matt.jpg` | AMKON 3BSQR-3-Matt |
| `3bsqr-5-glossy.jpg` | AMKON 3BSQR-5-Glossy |
| `3bsqr-6-glossy.jpg` | AMKON 3BSQR-6-Glossy |
| `3bcir-4-glossy.jpg` | AMKON 3BCIR-4-Glossy |
| `3bcir-7-glossy.jpg` | AMKON 3BCIR-7-Glossy |

**Induction (1):**

| File name | Product |
|---|---|
| `infrared-induction.jpg` | AMKON Infrared Induction |

## 3. Smart TVs (9 products) → `src/assets/products/tvs/`

| File name | Product |
|---|---|
| `amk-2400.jpg` | AMKON AMK-2400 (24") |
| `amk-3200.jpg` | AMKON AMK-3200 (32") |
| `amk-4000.jpg` | AMKON AMK-4000 (40") |
| `amk-4300.jpg` | AMKON AMK-4300 (43") |
| `amk-5000.jpg` | AMKON AMK-5000 (50") |
| `amk-5500.jpg` | AMKON AMK-5500 (55") |
| `amk-6500.jpg` | AMKON AMK-6500 (65") |
| `amk-7500.jpg` | AMKON AMK-7500 (75") |
| `amk-8600.jpg` | AMKON AMK-8600 (86") |

## 4. Digital Signage / Smart Displays (10 products) → `src/assets/products/signage/`

| File name | Product |
|---|---|
| `table-top-display-24.jpg` | Table Top Display 24" |
| `lamp-display-32.jpg` | Lamp Display 32" |
| `digital-signage-32.jpg` | Digital Signage Display 32" |
| `digital-standee-32.jpg` | Digital Standee 32" |
| `digital-signage-43.jpg` | Digital Signage Display 43" |
| `digital-standee-43.jpg` | Digital Standee 43" |
| `digital-signage-50.jpg` | Digital Signage Display 50" |
| `digital-signage-55.jpg` | Digital Signage Display 55" |
| `digital-signage-65.jpg` | Digital Signage Display 65" |
| `digital-signage-75.jpg` | Digital Signage Display 75" |

---

## Logo

The 2MM Care logo is already in place at `src/assets/logo/2mm-logo.jpeg` (used in the Navbar and
Footer). Replace this file (keep the same name) if you ever want to swap the logo image.

## Brand marquee (Footer / Home)

The "Brands We Sell & Service" marquee currently renders brand **names as text** (no logos
needed) — AMKON, Samsung, LG, Sony, Haier, Panasonic, Daikin, Voltas, Blue Star. No images
required there.
