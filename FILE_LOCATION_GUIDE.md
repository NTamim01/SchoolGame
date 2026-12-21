# File location guide

- frontend/app/page.tsx — brand, navigation, home copy, login, map, dashboard branches, game controls, speech, translation pairs and footer.
- frontend/app/layout.tsx — metadata and bundled font. frontend/app/style.css — colors, motion, touch and viewport rules.
- frontend/app/Island.tsx — original floating castle. Logo and world icons come from lucide-react.
- shared/worlds.ts — English and Bangla names for Math Kingdom, Science Island, English City, Bangla Village, History Land, Geography World, Coding Planet, Nature Forest, Space Galaxy and Life Skills Town.
- learning-content/draft.ts — same order, four consecutive entries per world for bands 1–2, 3–5, 6–8 and 9–10. Titles, ordered solutions and hints.
- game-engine/score.ts — matching and shuffle. backend/src/app.ts — REST, session checks, permissions, first-win reward, assignments, proposal reviews. backend/src/server.ts — listener.
- database/001.sql — schema. database/db.ts — connections. database/seed.ts — demo roles.
- frontend/next.config.mjs — API proxy. playwright.config.ts and tests/browser.spec.ts — Edge. tests/api.ts — integration tests.
- Registration, password recovery/change, avatar editing, pricing, adaptive learning and production deployment have no implementations yet.School switching and controls live in frontend/app/Schools.tsx and backend/src/schools.ts. database/001.sql defines admin_event. tests/admin.spec.ts covers switching with playwright.local.cjs against the running demo.
Password settings for signed-in users live in frontend/app/Password.tsx and backend/src/app.ts (POST /api/v1/account/password). See tests/password.spec.ts and tests/api.ts.
Bangladesh draft lessons 40–79 live in learning-content/bangladesh.ts. Subject names and grade bands are in shared/worlds.ts. Original global IDs 0–39 stay unchanged.
Subject practice v2 — learning-content/draft.ts parses Global (0–39), bangladesh.ts (40–79) and practice.ts (80–119). Rows are prompt | answer with optional semicolon-separated distractors | hint | explanation. Keep slot order stable. Assignment IDs follow subject slots. New win rows use 1000 + slot to preserve earlier stars separately.
Subject practice stream — frontend/app/SubjectArt.tsx contains ten shared SVG illustrations. shared/worlds.ts controls bilingual subject names. learning-content/translations.ts contains alternate starter translations, stream.ts provides further practice. POST /api/v1/practice accepts original slot and step. POST /api/v1/play grades the same slot, step, language and answer. Starter wins remain unique. Further practice is unscored and can repeat.
British Curriculum (slots 120–169): learning-content/british.ts contains five starters per class and extended practice. learning-content/stream.ts selects follow-ups. Class 1–6 primary, 7–8 lower secondary and 9–10 exam preparation are editorial groupings, not official board equivalences. frontend/app/Brand.tsx contains the animated SchoolGame mark, login robot and NTDevs footer links. The Render hostname and internal API keys remain unchanged.
Homepage hero, track shortcuts and image are frontend/app/Cover.tsx, frontend/app/editorial.css and frontend/public/explorer.webp. Space Grotesk is imported in frontend/app/layout.tsx.
