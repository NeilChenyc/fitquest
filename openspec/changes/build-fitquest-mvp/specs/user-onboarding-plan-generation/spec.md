## ADDED Requirements

### Requirement: First-run setup captures fitness profile
The system SHALL present a first-run setup page that captures height, weight, exercise experience, one or more exercise goals, weekly exercise frequency, and single-session duration.

#### Scenario: User completes setup fields
- **WHEN** a first-time user opens the app and enters valid profile selections
- **THEN** the setup page displays the entered profile values and enables generation of a training plan

#### Scenario: User selects multiple goals
- **WHEN** the user selects more than one exercise goal
- **THEN** the system stores all selected goals for recommendation and display

### Requirement: BMI display uses profile inputs
The system SHALL calculate and display BMI after the user enters height and weight, and SHALL label BMI as an intensity reference only, not a medical judgment.

#### Scenario: BMI is calculated
- **WHEN** the user enters height `178 cm` and weight `72 kg`
- **THEN** the system displays a BMI value near `22.7` and a normal-status style label

#### Scenario: BMI disclaimer is visible
- **WHEN** BMI is displayed on the setup page
- **THEN** the system shows that BMI is only used as a task intensity reference and is not medical judgment

### Requirement: Fixed training library is canonical
The system SHALL provide a fixed training library grouped by cardio, strength, mixed training, and ball sports, with each task containing name, type, description, difficulty, duration, XP reward, and coin reward.

#### Scenario: Training library categories are available
- **WHEN** the system loads training data
- **THEN** it includes the four categories 有氧运动, 力量训练, 综合训练, and 球类运动

#### Scenario: Task metadata is preserved
- **WHEN** a training task is used in a plan, task center, or check-in
- **THEN** the system uses the original task duration, difficulty, XP reward, and coin reward from the fixed library

### Requirement: Recommendation generates weekly plan from fixed library
The system SHALL generate a weekly training plan from the fixed training library according to the user's profile, selected goals, exercise experience, weekly frequency, and session duration.

#### Scenario: Plan frequency matches user selection
- **WHEN** the user selects 每周 4 次 and generates a plan
- **THEN** the system creates four planned training days for the week

#### Scenario: Generated tasks come from fixed library
- **WHEN** the system generates a weekly plan
- **THEN** every planned task references an existing fixed-library task and no external task is created

#### Scenario: Recommendation respects experience
- **WHEN** the user selects 新手 as exercise experience
- **THEN** the generated plan avoids consecutive challenge-difficulty tasks and favors light or standard tasks

#### Scenario: Recommendation balances multiple goals
- **WHEN** the user selects both 减脂 and 保持健康
- **THEN** the generated plan includes a mix that favors cardio or mixed training while including accessible habit-building tasks

### Requirement: Recommendation output includes summary and reasons
The system SHALL output a goal summary, weekly plan, today's task, recommended task list, and a recommendation reason for each recommended task.

#### Scenario: Dashboard receives generated plan summary
- **WHEN** plan generation completes
- **THEN** the system exposes the current goals, weekly frequency, session duration, weekly focus, and recommendation rationale for Dashboard display

#### Scenario: Recommended tasks include reasons
- **WHEN** the task center displays recommended tasks
- **THEN** each recommended task includes a reason tied to the user's selected goals, experience, or duration preference

### Requirement: Plan regeneration and goal adjustment are supported
The system SHALL allow users to regenerate the plan from the current profile and return to setup to adjust goals or training preferences.

#### Scenario: User regenerates plan
- **WHEN** the user selects 重新生成计划
- **THEN** the system generates a refreshed weekly plan from current profile data and updates Dashboard and task center recommendations

#### Scenario: User adjusts goals
- **WHEN** the user selects 调整目标
- **THEN** the system returns to the setup page with existing profile values available for editing
