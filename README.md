# LearnVerse • local development edition

Use Node 24 or 26 and npm. From this directory on Windows run

    npm.cmd install
    npm.cmd run setup
    npm.cmd run dev

Open http://127.0.0.1:3000 and select Start Your Adventure. Sign in as student.sun with Explore!2026. Choose Class 3–5 and Math Kingdom. Select 1/4, 1/2, 3/4 and 1, then Check. Replay earns no extra star.

The same local-only password works for teacher.sun, parent.sun, admin.sun, creator.sun, reviewer.sun and platform.sun. Replace sun with green for the second school except for platform. Never enter personal data. Setup explicitly seeds fictional accounts into storage/demo. Stop both servers before setup or browser tests because the embedded database needs exclusive access.

Run npm.cmd run typecheck, npm.cmd run lint (format check), npm.cmd test, npm.cmd run build and npm.cmd run test:e2e in order. The browser test needs Edge and the seeded local database and records a demo win. test:responsive runs the same journey. dev:backend and dev:frontend start individual services.

For standalone PostgreSQL set DATABASE_URL in the shell and run npm.cmd run db:migrate only. Demo seeding is blocked there. No production provisioning exists yet. See DEVELOPMENT_STATUS.md for release blockers and SPEC.md for the full requirements.
## School management
Sign in as platform.sun and select Manage School. All schools returns to the list. admin.sun opens its own school directly. Both can rename the school, see students and progress, change classes, list teachers and guardians, and assign or remove school missions. Audit log shows the last 30 opens and successful edits. Removing a mission preserves stars. External PostgreSQL requires npm run db:migrate before upgrading. The local server initializes missing tables on startup.

## Railway preview
Deploy main from the repository root with the Dockerfile. Attach a dedicated empty PostgreSQL database via DATABASE_URL. Set BOOTSTRAP_PASSWORD to a unique random 32-character Railway secret on first launch for platform.owner, then remove the variable after successful login. No users are provisioned without this variable. Never use demo credentials or seed production. The app and API share PORT and /api/v1/health checks SQL. Enable HTTPS via a Railway domain. This preview does not yet include school or student provisioning. Use fictional data only.

## Render preview
[Deploy on Render](https://render.com/deploy?repo=https://github.com/NTamim01/SchoolGame) using render.yaml. Verify both plans show Free before applying. Use fictional data only. Free Postgres expires after 30 days. The web service can sleep after 15 idle minutes. Sign in as platform.owner with BOOTSTRAP_PASSWORD from the private Render service environment. Save it privately and remove the bootstrap variable after the first login. Local demo accounts are not seeded. Deploy updates manually.
