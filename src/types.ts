export type Goal = "减脂" | "增肌" | "保持健康" | "提升体能";
export type Experience = "新手" | "有一定基础" | "经常运动";
export type Frequency = "每周 2 次" | "每周 3 次" | "每周 4 次" | "每周 5 次以上";
export type DurationPreference = "10-15 分钟" | "20-30 分钟" | "30-45 分钟" | "45 分钟以上";
export type TaskCategory = "有氧运动" | "力量训练" | "综合训练" | "球类运动";
export type Difficulty = "轻松" | "标准" | "挑战";
export type TaskStatus = "未开始" | "进行中" | "未完成" | "已完成";
export type Feeling = "轻松" | "正常" | "有点累" | "很累";
export type BadgeCategory = "连续打卡" | "目标成就" | "力量成就" | "小队成就";
export type Rarity = "普通" | "稀有" | "史诗";

export interface Profile {
  height: number;
  weight: number;
  experience: Experience;
  goals: Goal[];
  frequency: Frequency;
  duration: DurationPreference;
}

export interface TrainingTask {
  id: string;
  name: string;
  category: TaskCategory;
  type: "有氧" | "力量" | "综合" | "球类";
  description: string;
  difficulty: Difficulty;
  duration: number;
  xp: number;
  coins: number;
}

export interface RecommendedTask {
  task: TrainingTask;
  reason: string;
}

export interface PlanDay {
  id: string;
  day: string;
  task: TrainingTask;
  reason: string;
  status: TaskStatus;
}

export interface GeneratedPlan {
  goalSummary: string;
  weeklyStatement: string;
  weeklyFocus: string;
  overallReason: string;
  days: PlanDay[];
  today: PlanDay;
  recommendations: RecommendedTask[];
}

export interface Level {
  level: number;
  title: string;
  minXp: number;
  maxXp: number | null;
}

export interface Badge {
  id: string;
  icon: string;
  name: string;
  condition: string;
  category: BadgeCategory;
  rarity: Rarity;
}

export interface FeedItem {
  id: string;
  avatar: string;
  name: string;
  activity: string;
  reward: string;
  time: string;
}

export interface TeamMember {
  name: string;
  minutes: number;
  points: number;
}

export interface TeamChallenge {
  name: string;
  theme: string;
  target: string;
}

export interface TeamState {
  name: string;
  members: number;
  challenge: string;
  targetMinutes: number;
  progressMinutes: number;
  rank: number;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  level: string;
  points: number;
  workouts: number;
}

export interface LeaderboardTeam {
  rank: number;
  name: string;
  members: number;
  points: number;
  progress: number;
}

export interface RewardPayload {
  task: TrainingTask;
  xp: number;
  coins: number;
  streak: number;
  badgeHint: string;
}
