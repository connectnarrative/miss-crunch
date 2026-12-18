# Moving Miss Crunch into `connectnarrative/miss-crunch`

The original user-uploaded `miss-crunch.zip` has been unpacked, modified and repackaged into a complete GitHub-ready source archive. This archive has been prepared locally. **It is not yet pushed to GitHub or deployed to production.**

## Push using Git on a Mac

1. Download `miss-crunch-github-ready-2026-10-14-35k.zip` and unzip it in Finder.
2. **Easiest:** Open Terminal in the unzipped folder and run `bash scripts/push-to-github.sh` (uses your existing Git sign-in). The script checks the 35,000 COP price, clones the repository, adds the complete source, and pushes it. For manual steps, use the instructions below.
3. **Manual alternative:** run `git clone https://github.com/connectnarrative/miss-crunch.git`; copy **everything inside** the unzipped source directory into that clone, including hidden `.gitignore` and `.npmrc` but never replace the clone's `.git`.
4. From inside the cloned repository (manual alternative), run:

```bash
git add -A
git commit -m "Import existing Miss Crunch site with Shop Saturday specials"
git push origin main
```

Alternatively, a browser-based Work session with authenticated GitHub file upload can perform the import. Do not upload the ZIP alone to the repository and assume GitHub will expand it; it will not.

## Verification before production

- GitHub contains `app/`, `lib/`, `public/`, `package.json`, `package-lock.json` and `next.config.ts` at the root (not only a ZIP file).
- Install and build with Node >=22.13: `npm ci` then `npm run build`.
- Preview `/shop` and `/specials` (Spanish and English); test Hallacas $70,000 COP and Empanadas Árabes $35,000 COP, genuine photos, add-to-cart, Saturday price, price lines and WhatsApp totals.
- Confirm Arabian empanada count per package with Andrea before advertising a count.
- The user confirmed the canonical domain is **https://misscrunch.vercel.app/** (no hyphen). This domain is associated with a separate existing Vercel deployment from `miss-crunch.vercel.app`. Do not reassign any production alias without confirming the exact existing target and passing preview tests.
- Compare against the latest live site before replacing it. A ZIP export may precede changes on the current deployment.

The ChatGPT GitHub app has repository write permission, but its available write actions accept text and base64 payloads, not a local ZIP path. The binary photos/videos prevent a verified complete automatic push from the local container in this session. Its previously staged README and product manifest in the GitHub repo are not the website source.

## Production domain (user-confirmed)

The target is **https://misscrunch.vercel.app/** without a hyphen. The Vercel project/domain lookup verified that this domain belongs to **`miss_crunch_vercel_website`** (ID `prj_44zv4ruGCozopem0gLyprs8rdvRx`) on the user's existing account. The unrelated **`miss-crunch`** Vercel project is not the target.

Once complete source is pushed to GitHub, open Vercel → project `miss_crunch_vercel_website` → Settings → Git → Connect Git Repository → select `connectnarrative/miss-crunch` with production branch `main`. First verify a preview with the correct pricing and checkout, then promote to production while keeping the existing domain attached. Do not create another Vercel project or transfer the domain unnecessarily.
