## ADDED Requirements

### Requirement: Check-in page selects a task
The check-in page SHALL allow the user to select a task from the generated weekly plan or fixed training library and SHALL show the selected task's description, reward, and recommendation reason when available.

#### Scenario: Dashboard passes selected task
- **WHEN** the user enters check-in from the Dashboard today's task
- **THEN** the check-in page defaults to the Dashboard task

#### Scenario: User changes selected task
- **WHEN** the user chooses another available task on the check-in page
- **THEN** the selected task details and default duration update to match that task

### Requirement: Check-in captures completion details
The check-in page SHALL capture actual exercise duration, exercise feeling, and whether the activity is public.

#### Scenario: Default duration is task duration
- **WHEN** a task is selected for check-in
- **THEN** the actual duration field defaults to the task's expected duration and remains editable

#### Scenario: User selects exercise feeling
- **WHEN** the user checks in
- **THEN** the system records one of 轻松, 正常, 有点累, or 很累 as the user's feeling

### Requirement: Completing check-in grants rewards
The system SHALL show a reward modal after successful check-in with task name, gained XP, gained coins, streak increment, and badge progress message.

#### Scenario: Reward modal appears
- **WHEN** the user taps 完成打卡 with a valid selected task
- **THEN** the system displays a success modal containing XP reward, coin reward, streak increment, and badge progress feedback

#### Scenario: Modal actions navigate appropriately
- **WHEN** the reward modal is visible
- **THEN** 查看成就 navigates to achievements and 继续运动 returns the user to task discovery or check-in continuation

### Requirement: Check-in updates demo state
The system SHALL update XP, coins, streak, today task status, weekly plan task status, team progress, friend activity, and badge progress after check-in.

#### Scenario: User rewards are updated
- **WHEN** a check-in completes
- **THEN** the user's XP increases by the selected task's XP and coins increase by the selected task's coin reward

#### Scenario: Plan and today statuses are updated
- **WHEN** a checked-in task matches today's task or a weekly plan item
- **THEN** those statuses change to completed

#### Scenario: Team progress increases
- **WHEN** a check-in completes with actual duration
- **THEN** the team progress increases by the entered actual duration

#### Scenario: Public check-in adds feed item
- **WHEN** a check-in completes with public sharing enabled
- **THEN** the friend activity feed receives a new item describing the completed task and reward

### Requirement: Level and streak calculations reflect updated XP
The system SHALL derive the user's level/title and streak display from the current demo state after rewards are applied.

#### Scenario: User crosses level threshold
- **WHEN** the user's XP total passes a level threshold
- **THEN** the displayed level and title update according to the level table

#### Scenario: Streak increments once per successful demo check-in
- **WHEN** a check-in completes successfully
- **THEN** the consecutive check-in count increases by one for the demo session
