## 1. Project Setup

- [x] 1.1 Initialize the frontend app scaffold with build, dev, lint, and preview scripts.
- [x] 1.2 Add the mobile-first app shell with constrained desktop width and bottom navigation.
- [x] 1.3 Add shared UI primitives for cards, tabs, buttons, tags, progress bars, modal, and section headers.
- [x] 1.4 Configure baseline styling tokens for green/teal primary color, yellow/orange reward color, light background, white cards, and challenge accents.

## 2. Domain Data and Types

- [x] 2.1 Add canonical fixed training library data for cardio, strength, mixed training, and ball sports.
- [x] 2.2 Add badge, level, team challenge, friend activity, member contribution, and leaderboard demo data.
- [x] 2.3 Add domain types or schemas for profile, goal, task, generated plan, check-in record, badge, feed item, team, and leaderboard rows.
- [x] 2.4 Add helper utilities for BMI calculation, level lookup, reward formatting, task status lookup, and progress percentages.

## 3. Recommendation and State Logic

- [x] 3.1 Implement deterministic plan generation that selects only fixed-library tasks.
- [x] 3.2 Match generated plan length to selected weekly frequency and distribute tasks across week days.
- [x] 3.3 Weight task selection by goals, exercise experience, and preferred session duration.
- [x] 3.4 Avoid consecutive challenge-difficulty tasks and preserve original task metadata.
- [x] 3.5 Generate goal summary, weekly focus, today's task, recommended task list, and per-task reasons.
- [x] 3.6 Implement client-side app state for profile, plan, selected tab, selected check-in task, rewards, task statuses, team progress, feed, and badges.

## 4. Onboarding and Plan Generation

- [x] 4.1 Build the first-run setup page with height, weight, experience, goals, frequency, and duration controls.
- [x] 4.2 Display live BMI value, status label, and BMI disclaimer after height and weight entry.
- [x] 4.3 Save profile data and generate the weekly plan when the user taps 生成我的训练计划.
- [x] 4.4 Support 调整目标 by returning to setup with existing profile values.
- [x] 4.5 Support 重新生成计划 by refreshing the plan and recommendations from current profile data.

## 5. Dashboard and Task Center

- [x] 5.1 Build Dashboard user status card with name, level/title, XP progress, coins, streak, profile, BMI, and goals.
- [x] 5.2 Build Dashboard AI plan summary card with current goals, weekly plan statement, weekly focus, and reason.
- [x] 5.3 Build today's task card with task metadata, AI reason, reward, status, and 去打卡 action.
- [x] 5.4 Build weekly plan card with day, task, type, and completion status.
- [x] 5.5 Build team progress and friend activity preview cards on Dashboard.
- [x] 5.6 Build task center tabs for recommended tasks and all training categories.
- [x] 5.7 Build reusable task cards with metadata, status, AI reason where applicable, and check-in action.

## 6. Check-in and Rewards

- [x] 6.1 Build check-in page with task selector from weekly plan and fixed library.
- [x] 6.2 Show selected task information, reward, recommendation reason, editable actual duration, feeling selector, and public toggle.
- [x] 6.3 Implement 完成打卡 validation and reward modal.
- [x] 6.4 Update XP, coins, streak, today task status, weekly plan status, team progress, feed, and badge progress after check-in.
- [x] 6.5 Implement reward modal actions for 查看成就 and 继续运动.
- [x] 6.6 Update level/title display when XP crosses level thresholds.

## 7. Achievements, Social, and Leaderboards

- [x] 7.1 Build achievement overview with unlocked count, current title, recent unlock, and streak.
- [x] 7.2 Build badge category filters and badge wall with icon, name, condition, lock state, rarity, and category.
- [x] 7.3 Build social page modules for 好友动态, 我的小队, and 排行榜.
- [x] 7.4 Build friend activity cards with avatar, activity summary, rewards, time, and interaction buttons.
- [x] 7.5 Implement 点赞, 鼓励一下, and 邀请 PK demo feedback states.
- [x] 7.6 Build team challenge view with progress, member contribution board, challenge list, and team operation feedback.
- [x] 7.7 Build leaderboard tabs for friends, teams, campus, and goal rankings with goal sub-ranking filters.

## 8. Verification and Delivery

- [x] 8.1 Verify the first-run flow from setup to generated Dashboard.
- [x] 8.2 Verify Dashboard to check-in flow updates rewards, task status, team progress, feed, badges, and level display.
- [x] 8.3 Verify task center category tabs show the full fixed training library.
- [x] 8.4 Verify achievement, social, team, and leaderboard modules render required demo content and interaction feedback.
- [x] 8.5 Run lint/build checks and fix blocking issues.
- [x] 8.6 Start the local dev server and verify the app in a browser at mobile and desktop widths.
- [x] 8.7 Prepare deployment instructions or deployment configuration for a public Web App link.
