## Context

FitQuest is starting from an empty project directory with a finalized product requirements document at `docs/fitquest-product-requirements.md`. The first delivery must be a deployable mobile-first Web App demo for college students, using frontend-simulated data and interactions instead of real authentication, backend storage, GPS, or health integrations.

The MVP combines several tightly coupled product surfaces: first-run profile setup, a fixed training library, generated weekly plans, Dashboard, task center, check-in rewards, achievements, team progress, friend activity, and leaderboards. The implementation should prioritize a polished mobile experience while remaining simple enough to deploy and evaluate quickly.

## Goals / Non-Goals

**Goals:**

- Deliver a complete mobile-first Web App experience for the five bottom-nav sections: 首页, 任务, 打卡, 成就, 社交.
- Keep all demo data and generated state in the frontend so the app can run without backend services.
- Implement deterministic recommendation logic that behaves like an AI layer but only selects from the fixed training library.
- Support the core loop: setup -> generate plan -> view today task -> check in -> receive rewards -> see updated progress/social/achievement feedback.
- Make the UI young, clean, energetic, lightly gamified, and suitable for university students.
- Keep the implementation deployable as a static or single-page web application.

**Non-Goals:**

- Real login, account management, database persistence, campus verification, or admin management.
- Real GPS, route tracking, exercise sensor data, Apple Health, or Google Fit integrations.
- Real friend invitation, live multiplayer, push notifications, payment, or shop features.
- Medical interpretation of BMI or health advice beyond using BMI as a lightweight intensity reference.
- Generative AI calls at runtime; the MVP uses deterministic frontend recommendation logic.

## Decisions

1. Build as a client-rendered mobile-first single-page app.

   Rationale: The demo does not require backend rendering or server state, and the bottom navigation maps naturally to local view state. This keeps deployment simple and makes the full product loop easy to test.

   Alternative considered: a multi-page server-rendered app. Rejected because it adds routing and hosting complexity without improving the MVP.

2. Store canonical domain data as typed/static frontend data.

   Rationale: Training tasks, badge definitions, levels, challenges, feed seed data, and leaderboard rows are fixed by the product document. Keeping them as canonical data structures prevents UI text drift and lets recommendation/check-in logic reuse the same source.

   Alternative considered: hard-code content in each component. Rejected because it would duplicate task rewards, durations, categories, and labels across pages.

3. Implement recommendation as deterministic rule-based selection from the fixed library.

   Rationale: The requirements define "AI" as a recommendation layer with strict constraints. A rule-based engine can satisfy those constraints, produce explainable reasons, and avoid runtime API dependency.

   Alternative considered: call a model API to generate plans. Rejected for the MVP because outputs must never leave the fixed library or modify task metadata.

4. Use local application state for profile, generated plan, check-ins, rewards, and interaction feedback.

   Rationale: The Demo explicitly allows frontend-simulated data. Local state is enough to show XP, coins, streak, task status, team progress, feed insertion, badge progress, and button feedback in the same session.

   Alternative considered: browser localStorage persistence. It can be added if useful, but the MVP contract does not require persistence across reloads.

5. Treat the UI as a product surface, not a landing page.

   Rationale: The evaluator should immediately use the app: fill setup, generate a plan, browse tasks, complete check-in, and inspect achievements/social loops. The first screen should be setup for first-time users, then Dashboard after plan generation.

   Alternative considered: marketing hero or explanatory site. Rejected because delivery requires a usable Web App link.

## Risks / Trade-offs

- Recommendation may feel less "AI" than a generative model -> Mitigation: show goal summary, weekly focus, and per-task recommendation reasons based on user inputs.
- Single-session state resets on reload -> Mitigation: acceptable for demo; optional localStorage can be added during implementation if time allows.
- Many UI surfaces can create shallow implementation risk -> Mitigation: build shared components for task cards, progress bars, tabs, status tags, and reward displays.
- Mobile-first layout may underuse desktop space -> Mitigation: constrain app width on desktop while keeping the mobile experience primary.
- Badge progress can become complex -> Mitigation: implement the required visible locked/unlocked states and update core badges from check-in events.

## Migration Plan

1. Initialize the frontend app scaffold in the empty repository.
2. Add canonical data and domain types for training tasks, goals, badges, levels, teams, feed, and leaderboards.
3. Implement recommendation and check-in state logic.
4. Build mobile-first views and navigation.
5. Verify the core flows in a browser and prepare the app for deployment.

Rollback is straightforward during MVP development: revert the app files or reset to the OpenSpec artifacts because no backend migration or external data changes are involved.

## Open Questions

- Which deployment target will be used for the final Web App link, such as Vercel, Netlify, GitHub Pages, or another host?
- Should demo state persist across browser refresh via localStorage, or is in-session simulation enough for the assessment?
