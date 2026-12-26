# Images and fonts

## Image naming

| Pattern | Use |
| --- | --- |
| `{name}-640.webp` | Mobile and list thumbnails |
| `{name}-1100.webp` | Desktop and service heroes |
| `hero-night-1500.webp` / `hero-night-2400.webp` | Home hero and inner hero background |
| `hero-dawn-1500.webp` / `hero-dawn-2400.webp` | Home closing section; dawn hero frames |
| `portrait.webp` / `portrait-640.webp` | About page hero and home `#about` |
| `hero-depth.webp` | Home shader depth map |
| `og.jpg` | 1200×630 share image at the site root |
| `favicon.ico` | Site icon, 16 / 32 / 48, cropped from the portrait |
| `favicon-32x32.png` | PNG favicon fallback |
| `apple-touch-icon.png` | 180×180 home-screen icon |

Service photograph stems: `theodolite`, `lens`, `armillary`, `lantern`, `scale`, `dividers`, `clockwork`.

Keep width and height attributes on `<img>` tags. Decorative home service images use empty `alt`. Content photographs use descriptive `alt`.

## Fonts

| File | Family |
| --- | --- |
| `assets/fonts/cormorant-garamond.woff2` | Cormorant Garamond roman |
| `assets/fonts/cormorant-garamond-italic.woff2` | Cormorant Garamond italic |
| `assets/fonts/manrope.woff2` | Manrope |
| `assets/fonts/OFL-*.txt` | SIL Open Font License texts |

Pages preload the roman display font and Manrope. Italic loads when used.

## Live lists

- [Asset catalogue](../_generated/asset-catalog.md)
- [assets/img](catalog/img.md)
- [assets/fonts](catalog/fonts.md)
- [assets root files](catalog/root-files.md)
