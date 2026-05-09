## Why

FitQuest needs a deployable mobile-first Web App MVP that turns exercise planning, check-ins, rewards, and social motivation into one coherent student-facing experience. The current repository has the finalized product requirements but no implementation contract, so this change establishes the scope and build plan before development starts.

## What Changes

- Build the FitQuest mobile Web App MVP using frontend-simulated data only.
- Add first-run setup for body information, BMI display, goals, weekly frequency, and session duration.
- Add deterministic "AI recommendation" logic that selects from the fixed training library and generates a weekly plan.
- Add the main bottom navigation: 首页, 任务, 打卡, 成就, 社交.
- Add Dashboard cards for user status, AI plan summary, today's task, weekly plan, team progress, and friend activity.
- Add task center tabs for recommended tasks and the full training library.
- Add check-in flow with selected task details, duration/mood/privacy inputs, reward modal, and simulated state updates.
- Add achievement badges, level/XP/coin/streak progress, friend feed, team challenge information, and leaderboards.
- Exclude real login, database, GPS, health integrations, payments, real invites, campus verification, and admin systems.

## Capabilities

### New Capabilities

- `user-onboarding-plan-generation`: First-run profile capture, BMI display, fixed training library, and weekly plan/recommendation generation.
- `dashboard-task-center`: Mobile app navigation, Dashboard, weekly plan display, recommended task cards, and categorized training library browsing.
- `check-in-reward-state`: Exercise check-in flow, reward feedback, and simulated XP/coins/streak/task/team/feed state updates.
- `achievement-social-leaderboards`: Badge wall, gamified level display, friend interactions, team challenge progress, and leaderboard presentation.

### Modified Capabilities

- None.

## Impact

- Creates the initial frontend application structure for a mobile-first deployable Web App.
- Adds static domain data for training tasks, badges, levels, team challenges, social feed, and leaderboards.
- Adds local client-side state management for demo interactions and generated plans.
- Adds UI styling for a young, clean, active, lightly gamified college fitness product.
- No backend API, persistent database, authentication, GPS, health platform, payment, or admin integration is required for this MVP.
