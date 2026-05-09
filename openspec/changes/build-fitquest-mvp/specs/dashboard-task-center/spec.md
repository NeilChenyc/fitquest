## ADDED Requirements

### Requirement: Mobile bottom navigation exposes primary sections
The system SHALL provide a mobile-first bottom navigation with 首页, 任务, 打卡, 成就, and 社交 sections.

#### Scenario: User switches sections
- **WHEN** the user taps a bottom navigation item
- **THEN** the app displays the corresponding section without requiring page reload

#### Scenario: Active section is visible
- **WHEN** a section is selected
- **THEN** the selected navigation item is visually distinguished from the others

### Requirement: Dashboard shows user status
The Dashboard SHALL display the demo user's name, level/title, XP progress, coin balance, streak, height, weight, BMI, and selected goals.

#### Scenario: Dashboard loads after plan generation
- **WHEN** the user generates a plan from setup
- **THEN** the Dashboard displays the user's profile and gamified status summary

#### Scenario: XP progress is visible
- **WHEN** the Dashboard displays user status
- **THEN** the system shows current XP against the next level threshold using a progress indicator

### Requirement: Dashboard shows AI plan and today's task
The Dashboard SHALL display the current goal summary, AI recommendation plan, weekly focus, recommendation reason, today's task details, reward, and completion status.

#### Scenario: Today task card is shown
- **WHEN** a generated plan exists
- **THEN** the Dashboard shows the default today's task with type, description, recommendation reason, reward, and status

#### Scenario: User starts check-in from Dashboard
- **WHEN** the user taps 去打卡 on today's task
- **THEN** the system navigates to the check-in section with today's task selected

### Requirement: Dashboard shows weekly plan
The Dashboard SHALL display the generated weekly training plan with day, task name, task type, and completion status.

#### Scenario: Weekly plan matches generated tasks
- **WHEN** the Dashboard renders the weekly plan
- **THEN** it displays exactly the generated planned days and their current statuses

#### Scenario: Completed plan item is reflected
- **WHEN** a planned task is checked in successfully
- **THEN** the corresponding weekly plan row changes to completed

### Requirement: Dashboard shows team and friend previews
The Dashboard SHALL show team progress and the two most recent friend activity items.

#### Scenario: Team progress card displays challenge state
- **WHEN** the Dashboard renders team progress
- **THEN** it shows team name, current challenge, weekly target, current progress, and team rank

#### Scenario: Friend preview displays recent activity
- **WHEN** the Dashboard renders friend activity
- **THEN** it shows the two most recent feed items with friend name and activity summary

### Requirement: Task center supports recommendation and library tabs
The task center SHALL provide tabs for 推荐任务, 有氧运动, 力量训练, 综合训练, and 球类运动.

#### Scenario: User views recommended tasks
- **WHEN** the user opens the task center
- **THEN** the 推荐任务 tab displays tasks selected by the recommendation logic

#### Scenario: User views category library
- **WHEN** the user selects a training category tab
- **THEN** the task center displays all fixed-library tasks for that category

### Requirement: Task cards show complete task metadata
Task cards SHALL display task name, type, description, recommendation reason when applicable, difficulty, duration, XP reward, coin reward, status, and an action button.

#### Scenario: Recommended task card includes AI reason
- **WHEN** the task card is in 推荐任务
- **THEN** it includes the task's recommendation reason

#### Scenario: Task action routes to check-in
- **WHEN** the user taps 开始任务 or 去打卡 on a task card
- **THEN** the system navigates to the check-in section with that task selected
