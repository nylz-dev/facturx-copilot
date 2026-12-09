# Behavioral guidelines (Karpathy-inspired)
Source: https://github.com/forrestchang/andrej-karpathy-skills (CLAUDE.md, MIT). Merge with project-specific instructions.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

# Projet : FacturXPro (repo facturx-copilot)

Convertit des factures PDF françaises (natives ou scannées) en Factur-X (PDF/A-3b + XML EN 16931, profil BASIC). Offres : gratuit 3/mois, Pro 100/mois, Cabinet illimité. Blog SEO sur la facturation électronique. Site en français, domaine facturexpro.fr (constantes dans `lib/site.tsx`).

## Stack
- Next 16, React 19, App Router, Tailwind 3 + `@tailwindcss/typography`. Alias `@/*` → racine.
- Mistral (OCR + extraction) : `lib/pdf-extractor.ts`. XML : `lib/facturx-generator.ts` (xmlbuilder2). Intégration PDF : `lib/pdf-embedder.ts` (pdf-lib).
- Stripe, Supabase (`lib/supabase-admin.ts` = client service-role).

## API
- Interne : `app/api/convert`, `app/api/xml-preview` (quota gratuit par IP ou licence).
- Paiement : `app/api/checkout` (abonnement), `app/api/checkout-single` (1 €), `app/api/licence`, `app/api/stripe-webhook` (signature vérifiée).
- **API publique `app/api/v1/*`** (convert, profiles, health) : contrat utilisé par des clients externes (RapidAPI, clés API). Ne pas changer les paramètres, formats de réponse ni en-têtes sans le demander.

## Zones sensibles (demander avant de modifier)
- Paiements et droits : `app/api/stripe-webhook`, `lib/entitlements.ts` (table `facturx_subscribers`), `lib/tokens.ts` (table `facturx_tokens`), `lib/quota.ts`, `lib/stripe-plans.ts`.
- Conformité Factur-X : `lib/facturx-generator.ts`, `lib/pdf-embedder.ts`.

## Blog
- Articles : `content/blog/<slug>.md`. Frontmatter : `title`, `description`, `category` (Factur-X, Réglementation ou Tutoriel), `date` (AAAA-MM-JJ) ; optionnels `updated`, `cover`.
- Sitemap et couverture générés automatiquement, aucune autre étape.
- Une section `## Questions fréquentes` avec des `### question` produit le JSON-LD FAQPage.
- Des articles viennent aussi de Supabase (table `articles`) ; en cas de même slug, le fichier local gagne.

## SEO / GEO
`app/robots.ts` (autorise les crawlers IA), `app/sitemap.ts`, `public/llms.txt`, `public/138395c0b55464675067e968b66642f7.txt` (clé IndexNow : ne pas supprimer ni renommer).

## Variables d'environnement (noms seulement, jamais commiter de valeurs)
`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_BASE_URL`, `MISTRAL_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `BLOG_SUPABASE_URL`, `BLOG_SUPABASE_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `RAPIDAPI_PROXY_SECRET`, `API_KEYS`.

## Vérifier
Pas de tests ni de script lint. Vérification = `npm run build` sans erreur.
