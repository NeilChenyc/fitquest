import { trainingLibrary } from "./data";
import type { Difficulty, DurationPreference, Frequency, GeneratedPlan, Goal, Profile, RecommendedTask, TaskCategory, TrainingTask, WeekEntry, WeekPlanDay } from "./types";
import { calculateBmi } from "./utils";

const weekDays = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"] as const;

const frequencyMap: Record<Frequency, number> = {
  "每周 2 次": 2,
  "每周 3 次": 3,
  "每周 4 次": 4,
  "每周 5 次以上": 5,
};

const durationTarget: Record<DurationPreference, number> = {
  "10-15 分钟": 15,
  "20-30 分钟": 25,
  "30-45 分钟": 35,
  "45 分钟以上": 45,
};

const goalCategoryWeights: Record<Goal, Record<TaskCategory, number>> = {
  减脂: { 有氧运动: 5, 综合训练: 4, 力量训练: 2, 球类运动: 3 },
  增肌: { 力量训练: 5, 综合训练: 3, 有氧运动: 1, 球类运动: 2 },
  保持健康: { 有氧运动: 3, 力量训练: 3, 综合训练: 2, 球类运动: 4 },
  提升体能: { 综合训练: 5, 有氧运动: 4, 力量训练: 3, 球类运动: 3 },
};

const experienceDifficulty: Record<Profile["experience"], Record<Difficulty, number>> = {
  新手: { 轻松: 5, 标准: 3, 挑战: -4 },
  有一定基础: { 轻松: 2, 标准: 5, 挑战: 1 },
  经常运动: { 轻松: 1, 标准: 4, 挑战: 4 },
};

export function generatePlan(profile: Profile): GeneratedPlan {
  const target = durationTarget[profile.duration];
  const bmi = calculateBmi(profile.height, profile.weight);
  const sorted = [...trainingLibrary].sort((a, b) => scoreTask(b, profile, target, bmi) - scoreTask(a, profile, target, bmi));
  const count = frequencyMap[profile.frequency];
  const todayIndex = getTodayIndex();
  const scheduledIndices = buildScheduleIndices(count, todayIndex);
  const scheduledDays = scheduledIndices.map((index) => weekDays[index]);
  const selected: TrainingTask[] = [];

  for (const candidate of sorted) {
    if (selected.length >= count) break;
    const last = selected[selected.length - 1];
    if (last?.difficulty === "挑战" && candidate.difficulty === "挑战") continue;
    if (selected.some((task) => task.id === candidate.id)) continue;
    selected.push(candidate);
  }

  for (const fallback of sorted) {
    if (selected.length >= count) break;
    if (!selected.some((task) => task.id === fallback.id)) selected.push(fallback);
  }

  const recommendations: RecommendedTask[] = sorted.slice(0, 6).map((task) => ({
    task,
    reason: reasonForTask(task, profile),
  }));

  const planDays = selected.map((task, index) => ({
    id: `${scheduledDays[index]}-${task.id}`,
    day: scheduledDays[index],
    task,
    reason: reasonForTask(task, profile),
    status: "未完成" as const,
  }));

  const week = buildWeekPlan({
    scheduledIndices,
    selected,
    planDays,
    sorted,
    profile,
  });

  const today = planDays.find((day) => day.day === weekDays[todayIndex]) ?? planDays[0];

  return {
    goalSummary: profile.goals.join(" + "),
    weeklyStatement: `${profile.frequency}，每次 ${profile.duration}`,
    weeklyFocus: weeklyFocus(profile.goals),
    overallReason: overallReason(profile.goals, profile.experience),
    days: planDays,
    week,
    today,
    recommendations,
  };
}

function buildWeekPlan(args: {
  scheduledIndices: number[];
  selected: TrainingTask[];
  planDays: GeneratedPlan["days"];
  sorted: TrainingTask[];
  profile: Profile;
}): WeekPlanDay[] {
  const { scheduledIndices, selected, planDays, sorted, profile } = args;
  const dayTaskMap = new Map(planDays.map((day) => [day.day, day]));
  const strengthAddons = sorted
    .filter((task) => task.category === "力量训练" && task.difficulty !== "挑战" && !selected.some((picked) => picked.id === task.id))
    .slice(0, scheduledIndices.length >= 4 ? 2 : 1);
  const addOnTargets = scheduledIndices
    .filter((index) => dayTaskMap.get(weekDays[index])?.task.category !== "力量训练")
    .slice(0, strengthAddons.length);

  const week = weekDays.map((day) => {
    const planned = dayTaskMap.get(day);
    const entries: WeekEntry[] = [];

    if (planned) {
      entries.push({
        id: planned.id,
        kind: "task",
        title: planned.task.name,
        description: planned.task.description,
        duration: planned.task.duration,
        status: planned.status,
        task: planned.task,
        reason: planned.reason,
      });
    } else {
      entries.push({
        id: `${day}-recovery`,
        kind: "recovery",
        title: "恢复日",
        description: "安排拉伸、散步或自由活动，给身体一点恢复空间。",
        duration: null,
        status: "恢复日",
      });
    }

    return { day, entries };
  });

  addOnTargets.forEach((targetIndex, index) => {
    const task = strengthAddons[index];
    if (!task) return;
    const targetDay = week[targetIndex];
    if (!targetDay) return;
    targetDay.entries.push({
      id: `${targetDay.day}-${task.id}-bonus`,
      kind: "task",
      title: task.name,
      description: `${task.description} 作为本周的短时力量补充。`,
      duration: task.duration,
      status: "未完成",
      task,
      reason: reasonForTask(task, profile),
    });
  });

  return week;
}

function buildScheduleIndices(count: number, todayIndex: number): number[] {
  const offsets = count === 2
    ? [0, 3]
    : count === 3
      ? [-2, 0, 2]
      : count === 4
        ? [-3, -1, 0, 2]
        : [-3, -1, 0, 2, 4];

  return [...new Set(offsets.map((offset) => (todayIndex + offset + 7) % 7))].sort((a, b) => a - b);
}

function getTodayIndex() {
  const day = new Date().getDay();
  return day === 0 ? 6 : day - 1;
}

function scoreTask(task: TrainingTask, profile: Profile, target: number, bmi: number): number {
  const goalScore = profile.goals.reduce((sum, goal) => sum + goalCategoryWeights[goal][task.category], 0);
  const durationScore = Math.max(0, 6 - Math.abs(task.duration - target) / 4);
  const difficultyScore = experienceDifficulty[profile.experience][task.difficulty];
  const bmiAdjustment = bmi >= 28 && task.difficulty === "挑战" ? -2 : bmi < 18.5 && task.category === "力量训练" ? 1 : 0;
  const campusBonus = ["校园慢跑", "操场体能训练", "羽毛球", "篮球"].includes(task.name) ? 1 : 0;
  return goalScore + durationScore + difficultyScore + bmiAdjustment + campusBonus;
}

function reasonForTask(task: TrainingTask, profile: Profile): string {
  const goalParts: string[] = [];
  if (profile.goals.includes("减脂") && ["有氧运动", "综合训练"].includes(task.category)) goalParts.push("有助于提高运动消耗");
  if (profile.goals.includes("增肌") && task.category === "力量训练") goalParts.push("匹配力量增长目标");
  if (profile.goals.includes("保持健康") && task.difficulty !== "挑战") goalParts.push("强度稳定，适合建立习惯");
  if (profile.goals.includes("提升体能") && ["综合训练", "有氧运动", "球类运动"].includes(task.category)) goalParts.push("能提升心肺、协调和运动表现");

  const experience = profile.experience === "新手" && task.difficulty === "轻松"
    ? "对新手更友好"
    : profile.experience === "经常运动" && task.difficulty === "挑战"
      ? "能提供足够挑战"
      : "强度与当前经验匹配";

  const duration = `预计 ${task.duration} 分钟，贴近「${profile.duration}」偏好`;
  return `${goalParts[0] ?? "符合当前目标组合"}，${experience}，${duration}。`;
}

function weeklyFocus(goals: Goal[]): string {
  const focuses = new Set<string>();
  if (goals.includes("减脂")) focuses.add("有氧运动");
  if (goals.includes("增肌")) focuses.add("基础力量训练");
  if (goals.includes("保持健康")) focuses.add("稳定习惯");
  if (goals.includes("提升体能")) focuses.add("综合体能");
  return [...focuses].join(" + ");
}

function overallReason(goals: Goal[], experience: Profile["experience"]): string {
  const goalText = goals.length > 1 ? "当前计划兼顾多个目标" : `当前计划围绕「${goals[0]}」展开`;
  const levelText = experience === "新手" ? "优先降低启动门槛并避免连续高强度任务" : experience === "经常运动" ? "加入更具挑战性的任务保持刺激" : "以标准强度为主，兼顾进步和恢复";
  return `${goalText}，${levelText}。`;
}

export function allTasksWithReasons(profile: Profile): RecommendedTask[] {
  return trainingLibrary.map((task) => ({ task, reason: reasonForTask(task, profile) }));
}
