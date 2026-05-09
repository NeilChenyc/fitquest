## ADDED Requirements

### Requirement: Achievement page shows badge overview
The achievement page SHALL display unlocked badge count, current title, recently unlocked badge, consecutive check-in count, and badge category tabs.

#### Scenario: Achievement overview renders
- **WHEN** the user opens 成就
- **THEN** the page shows unlocked badge progress, current title, recent unlock, and streak count

#### Scenario: Badge category filter changes list
- **WHEN** the user selects 全部, 连续打卡, 目标成就, 力量成就, or 小队成就
- **THEN** the badge list displays badges for that category

### Requirement: Badge wall displays required badge metadata
The badge wall SHALL display badge icon, name, unlock condition, lock state, rarity, and category for the MVP badge set.

#### Scenario: Locked and unlocked badges are distinguishable
- **WHEN** the badge wall renders
- **THEN** unlocked badges and locked badges use visually distinct states

#### Scenario: Check-in can unlock badge progress
- **WHEN** the user completes check-ins that satisfy a badge condition
- **THEN** the related badge state updates to unlocked in the achievement page

### Requirement: Social page contains feed, team, and leaderboard modules
The social page SHALL provide modules for 好友动态, 我的小队, and 排行榜.

#### Scenario: User changes social module
- **WHEN** the user selects a social module tab
- **THEN** the corresponding feed, team, or leaderboard content is displayed

#### Scenario: Social content uses demo data
- **WHEN** the social page loads
- **THEN** it displays seeded friend activity, team challenge data, and leaderboard rows without requiring backend data

### Requirement: Friend activity supports interactions
Friend activity items SHALL display avatar, nickname, exercise content, rewards, time, and interaction buttons for 点赞, 鼓励一下, and 邀请 PK.

#### Scenario: Like feedback is shown
- **WHEN** the user taps 点赞 on a feed item
- **THEN** the item displays 已点赞 feedback

#### Scenario: Encouragement feedback is shown
- **WHEN** the user taps 鼓励一下 on a feed item
- **THEN** the item displays 已发送鼓励 feedback

#### Scenario: PK invite feedback is shown
- **WHEN** the user taps 邀请 PK on a feed item
- **THEN** the item displays PK 邀请已发送 feedback

### Requirement: Team module shows challenge and member contribution
The team module SHALL display team name, member count, current challenge, weekly target, current progress, weekly rank, member contribution board, available challenges, and team operation buttons.

#### Scenario: Team progress is visible
- **WHEN** the user opens 我的小队
- **THEN** the page shows team progress toward the weekly challenge target using numeric text and a progress indicator

#### Scenario: Team operation feedback is shown
- **WHEN** the user taps 邀请好友, 发起挑战, or 提醒队友
- **THEN** the system displays the corresponding demo feedback message

### Requirement: Leaderboards show friends, teams, campus, and goals
The leaderboard module SHALL provide 好友榜, 小队榜, 校园榜, and 目标榜 categories, with goal sub-rankings for 减脂榜, 增肌榜, 健康榜, and 体能榜.

#### Scenario: User views friend leaderboard
- **WHEN** the user selects 好友榜
- **THEN** the system displays ranked users with level, weekly points, and exercise count

#### Scenario: User views team leaderboard
- **WHEN** the user selects 小队榜
- **THEN** the system displays ranked teams with member count, weekly points, and completion progress

#### Scenario: User views goal leaderboard
- **WHEN** the user selects 目标榜 and a goal sub-ranking
- **THEN** the system displays users ranked according to the selected goal's demo scoring logic
