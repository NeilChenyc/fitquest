import { levels } from "./data";
import type { Badge, Goal, PlanDay, TrainingTask } from "./types";

export function calculateBmi(heightCm: number, weightKg: number): number {
  if (!heightCm || !weightKg) return 0;
  const meters = heightCm / 100;
  return Number((weightKg / (meters * meters)).toFixed(1));
}

export function bmiLabel(bmi: number): string {
  if (!bmi) return "待计算";
  if (bmi < 18.5) return "偏低";
  if (bmi < 24) return "正常";
  if (bmi < 28) return "偏高";
  return "较高";
}

export function getLevel(xp: number) {
  return levels.find((level) => xp >= level.minXp && (level.maxXp === null || xp <= level.maxXp)) ?? levels[0];
}

export function nextLevelXp(xp: number): number {
  const current = getLevel(xp);
  return current.maxXp === null ? current.minXp : current.maxXp + 1;
}

export function levelProgress(xp: number): number {
  const current = getLevel(xp);
  if (current.maxXp === null) return 100;
  const span = current.maxXp - current.minXp + 1;
  return Math.min(100, Math.round(((xp - current.minXp) / span) * 100));
}

export function rewardText(task: TrainingTask): string {
  return `+${task.xp} XP，+${task.coins} 金币`;
}

export function progress(current: number, target: number): number {
  return Math.min(100, Math.round((current / target) * 100));
}

export function planTaskIds(days: PlanDay[]) {
  return new Set(days.map((day) => day.task.id));
}

export function unlockedBadges(args: {
  streak: number;
  completedTasks: TrainingTask[];
  goals: Goal[];
  joinedTeam: boolean;
  badges: Badge[];
}) {
  const strengthCount = args.completedTasks.filter((task) => task.category === "力量训练").length;
  const upperCount = args.completedTasks.filter((task) => task.id === "upper-strength").length;
  const lowerCount = args.completedTasks.filter((task) => task.id === "lower-strength").length;
  const coreCount = args.completedTasks.filter((task) => task.id === "core-strength").length;
  const recommendedCount = args.completedTasks.length;
  const ids = new Set<string>();
  if (args.streak >= 1) ids.add("first");
  if (args.streak >= 3) ids.add("three-days");
  if (args.streak >= 7) ids.add("week");
  if (args.goals.includes("减脂") && recommendedCount >= 3) ids.add("fat-start");
  if (strengthCount >= 3) ids.add("strength-rookie");
  if (upperCount >= 3) ids.add("upper");
  if (lowerCount >= 3) ids.add("lower");
  if (coreCount >= 3) ids.add("core");
  if (args.goals.includes("提升体能") && recommendedCount >= 5) ids.add("stamina");
  if (args.goals.includes("保持健康") && args.streak >= 7) ids.add("health");
  if (args.joinedTeam) ids.add("team-core");
  return args.badges.filter((badge) => ids.has(badge.id));
}
