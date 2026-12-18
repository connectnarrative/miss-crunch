# Miss Crunch | Cartagena
See [Office checkout recovery](docs/OFFICE.md) for the current deployment contract and release gates.

Official website source recovered from the user-provided `miss-crunch.zip` on October 14, 2026, and expanded with Hallacas and Empanadas Árabes on the Shop catalogue at COP $70,000 for Hallacas and COP $35,000 for Empanadas Árabes.

**This is a GitHub-ready source export, not proof of a live production deployment.** Recheck environment configuration and run a preview before changing the public domain.

## App structure

- `app/SiteApp.tsx`: bilingual main website, main Shop, Saturday Specials, cart, WhatsApp order message and delivery UX.
- `lib/content.ts`: bilingual catalogue, prices, delivery-calculation settings, page copy.
- `app/CocinaApp.tsx` + `lib/cocina.ts`: separate Cocina meal-kit flows.
- `app/SaturdayCraving.tsx`: Saturday reminder.
- `public/assets/`: official photos and video. Empanadas Árabes gallery consists of five optimized photos supplied by the owner.
- `docs/SPECIALS-SHOP-RELEASE.md`: product policy and unresolved pack-size confirmation.

## Installation

```bash
npm ci
npm run build
npm start
```

Requires Node.js >=22.13.0. For Cloudflare-specific builder, see `scripts/`, `.openai/hosting.json`, and the provided `package.json`; D1 is optional only when appropriate for the feature using it. Never commit production environment secrets.

## Product pricing

- Hallacas: **70,000 COP**, pack of ten, Saturday pre-order.
- Empanadas Árabes: **35,000 COP** per package, pack quantity pending Andrea's confirmation; Saturday pre-order.
- Pasteles: **85,000 COP**, pack of ten (unchanged).

Both new Shop products remain listed in the Saturday section; the shared catalog provides current prices and `saturdayPrices` supplies the historical reference. New Shop orders include a Saturday delivery caveat in the cart and WhatsApp message. All existing non-special products and delivery fees retain their previous values.

## Important production checks

1. Confirm the ZIP is the intended baseline against the current live Vercel website; direct-drop Vercel deployment may have newer changes than this exported source.
2. Confirm Arabic empanada units per package and preparation/delivery details before declaring catalog complete.
3. Run desktop/mobile preview and checkout/WhatsApp handoff tests.
4. Keep the exact public URL **https://misscrunch.vercel.app/**. This differs from `miss-crunch.vercel.app`, which must not be substituted. Connect the GitHub repository to the existing Vercel project serving the no-hyphen URL only after preview verification.
