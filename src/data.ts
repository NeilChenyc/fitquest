import type { Badge, FeedItem, Friend, LeaderboardTeam, LeaderboardUser, Level, TeamChallenge, TeamMember, TeamState, TrainingTask } from "./types";

export const trainingLibrary: TrainingTask[] = [
  { id: "campus-jog", name: "校园慢跑", category: "有氧运动", type: "有氧", description: "在校园操场或周边进行中低强度跑步，适合建立基础运动习惯", difficulty: "标准", duration: 20, xp: 50 },
  { id: "power-walk", name: "快走", category: "有氧运动", type: "有氧", description: "以较快步频持续步行，适合低门槛开始运动", difficulty: "轻松", duration: 20, xp: 40 },
  { id: "jump-rope", name: "跳绳", category: "有氧运动", type: "有氧", description: "通过短时间高频跳跃提升心肺和消耗", difficulty: "标准", duration: 10, xp: 45 },
  { id: "cycling", name: "骑行", category: "有氧运动", type: "有氧", description: "适合中等强度有氧训练，可作为长时间运动任务", difficulty: "标准", duration: 30, xp: 60 },
  { id: "stairs", name: "爬楼梯", category: "有氧运动", type: "有氧", description: "利用校园楼梯进行短时高消耗训练", difficulty: "标准", duration: 12, xp: 50 },
  { id: "interval-run", name: "间歇跑", category: "有氧运动", type: "有氧", description: "快跑与慢走交替进行，提高心肺能力和运动强度", difficulty: "挑战", duration: 15, xp: 70 },
  { id: "upper-strength", name: "上肢力量训练", category: "力量训练", type: "力量", description: "包含俯卧撑、哑铃推举、哑铃划船、辅助引体等动作，强化胸、肩、背、手臂力量", difficulty: "标准", duration: 20, xp: 60 },
  { id: "lower-strength", name: "下肢力量训练", category: "力量训练", type: "力量", description: "包含深蹲、箭步蹲、臀桥、提踵等动作，强化腿部、臀部和下肢稳定性", difficulty: "标准", duration: 20, xp: 60 },
  { id: "core-strength", name: "核心力量训练", category: "力量训练", type: "力量", description: "包含平板支撑、卷腹、俄罗斯转体、登山跑等动作，提升核心稳定性", difficulty: "轻松", duration: 15, xp: 45 },
  { id: "full-body-strength", name: "全身力量循环", category: "力量训练", type: "力量", description: "组合上肢、下肢和核心动作，适合提升全身力量与运动消耗", difficulty: "挑战", duration: 25, xp: 80 },
  { id: "gym-strength", name: "健身房力量训练", category: "力量训练", type: "力量", description: "包含器械推胸、坐姿划船、腿举、哑铃训练等项目，适合有一定基础的用户", difficulty: "挑战", duration: 30, xp: 90 },
  { id: "bodyweight-basic", name: "自重力量入门", category: "力量训练", type: "力量", description: "以自身体重训练为主，适合新手完成基础力量训练", difficulty: "轻松", duration: 15, xp: 40 },
  { id: "upper-lower-combo", name: "上下肢综合训练", category: "力量训练", type: "力量", description: "结合上肢推拉和下肢力量动作，适合建立基础力量结构", difficulty: "标准", duration: 25, xp: 75 },
  { id: "explosive-strength", name: "爆发力力量训练", category: "力量训练", type: "力量", description: "包含跳深蹲、波比跳、登山跑等动作，提升爆发力和运动表现", difficulty: "挑战", duration: 20, xp: 85 },
  { id: "hiit-basic", name: "HIIT 入门训练", category: "综合训练", type: "综合", description: "通过短间歇高强度动作提升心肺和消耗", difficulty: "标准", duration: 15, xp: 70 },
  { id: "fat-burn-bodyweight", name: "自重燃脂训练", category: "综合训练", type: "综合", description: "使用自重动作完成连续训练，适合无器械场景", difficulty: "标准", duration: 15, xp: 60 },
  { id: "full-body-circuit", name: "全身循环训练", category: "综合训练", type: "综合", description: "结合有氧、力量和核心动作，适合作为综合挑战任务", difficulty: "挑战", duration: 25, xp: 85 },
  { id: "tabata", name: "Tabata 训练", category: "综合训练", type: "综合", description: "短时间高强度训练，适合进阶用户", difficulty: "挑战", duration: 12, xp: 75 },
  { id: "track-conditioning", name: "操场体能训练", category: "综合训练", type: "综合", description: "结合慢跑、冲刺、基础力量动作，适合校园场景", difficulty: "标准", duration: 20, xp: 70 },
  { id: "basketball", name: "篮球", category: "球类运动", type: "球类", description: "通过对抗、跑动和投篮提升体能与运动参与感", difficulty: "标准", duration: 30, xp: 80 },
  { id: "badminton", name: "羽毛球", category: "球类运动", type: "球类", description: "轻量、易组织，适合朋友之间共同参与", difficulty: "轻松", duration: 30, xp: 60 },
  { id: "football", name: "足球", category: "球类运动", type: "球类", description: "通过持续跑动和对抗提升耐力和爆发力", difficulty: "挑战", duration: 30, xp: 85 },
  { id: "tennis", name: "网球", category: "球类运动", type: "球类", description: "结合移动、挥拍和反应训练，提升协调性", difficulty: "标准", duration: 30, xp: 75 },
  { id: "table-tennis", name: "乒乓球", category: "球类运动", type: "球类", description: "低门槛球类运动，适合轻量运动和日常参与", difficulty: "轻松", duration: 25, xp: 45 },
];

export const levels: Level[] = [
  { level: 1, title: "运动新手", minXp: 0, maxXp: 99 },
  { level: 2, title: "校园起步者", minXp: 100, maxXp: 199 },
  { level: 3, title: "任务挑战者", minXp: 200, maxXp: 299 },
  { level: 4, title: "训练探索者", minXp: 300, maxXp: 399 },
  { level: 5, title: "校园冒险者", minXp: 400, maxXp: 499 },
  { level: 6, title: "运动达人", minXp: 500, maxXp: 699 },
  { level: 7, title: "体能进阶者", minXp: 700, maxXp: 899 },
  { level: 8, title: "小队核心", minXp: 900, maxXp: 1199 },
  { level: 9, title: "校园强者", minXp: 1200, maxXp: 1499 },
  { level: 10, title: "校园运动王", minXp: 1500, maxXp: null },
];

export const badges: Badge[] = [
  { id: "first", icon: "✦", name: "初次出发", condition: "完成第一次打卡", category: "连续打卡", rarity: "普通" },
  { id: "three-days", icon: "3", name: "三日坚持者", condition: "连续打卡 3 天", category: "连续打卡", rarity: "普通" },
  { id: "week", icon: "7", name: "一周挑战者", condition: "连续打卡 7 天", category: "连续打卡", rarity: "稀有" },
  { id: "fat-start", icon: "燃", name: "减脂启动者", condition: "当前目标包含减脂，且完成 3 次推荐训练", category: "目标成就", rarity: "普通" },
  { id: "strength-rookie", icon: "力", name: "力量新手", condition: "完成 3 次力量训练", category: "目标成就", rarity: "普通" },
  { id: "upper", icon: "上", name: "上肢训练者", condition: "完成 3 次上肢力量训练", category: "目标成就", rarity: "稀有" },
  { id: "lower", icon: "下", name: "下肢训练者", condition: "完成 3 次下肢力量训练", category: "目标成就", rarity: "稀有" },
  { id: "core", icon: "核", name: "核心稳定者", condition: "完成 3 次核心力量训练", category: "目标成就", rarity: "稀有" },
  { id: "stamina", icon: "闪", name: "体能挑战者", condition: "当前目标包含提升体能，且完成 5 次推荐训练", category: "目标成就", rarity: "稀有" },
  { id: "health", icon: "衡", name: "健康守护者", condition: "当前目标包含保持健康，且连续完成 7 天运动", category: "目标成就", rarity: "史诗" },
  { id: "team-core", icon: "队", name: "小队核心", condition: "参与 1 次小队挑战", category: "小队成就", rarity: "普通" },
  { id: "campus-king", icon: "王", name: "校园运动王", condition: "月榜进入前 10", category: "目标成就", rarity: "史诗" },
];

export const initialFeed: FeedItem[] = [
  { id: "feed-1", avatar: "A", name: "Alex", activity: "完成了 25 分钟校园慢跑", reward: "+60 XP", time: "10 分钟前" },
  { id: "feed-2", avatar: "C", name: "Cindy", activity: "解锁了「三日坚持者」徽章", reward: "+100 XP", time: "28 分钟前" },
  { id: "feed-3", avatar: "M", name: "Mia", activity: "完成了 30 分钟羽毛球", reward: "+60 XP", time: "1 小时前" },
];

export const initialFriends: Friend[] = [
  { id: "friend-1", name: "Alex", avatar: "A", note: "宿舍楼下固定跑友", status: "刚完成 25 分钟慢跑" },
  { id: "friend-2", name: "Cindy", avatar: "C", note: "每周末一起打羽毛球", status: "解锁了三日坚持者" },
  { id: "friend-3", name: "Mia", avatar: "M", note: "社团球搭子", status: "1 小时前完成训练" },
  { id: "friend-4", name: "Jason", avatar: "J", note: "力量区老搭档", status: "正在进行下肢力量训练" },
];

export const initialTeam: TeamState = {
  name: "宿舍燃脂小队",
  members: 5,
  challengeId: "week-burn",
  challenge: "一周燃脂挑战",
  targetLabel: "全队累计完成 500 分钟运动",
  targetValue: 500,
  progressValue: 365,
  unitLabel: "分钟",
  rank: 3,
};

export const teamMembers: TeamMember[] = [
  { name: "Neil", minutes: 110, points: 780 },
  { name: "Alex", minutes: 90, points: 860 },
  { name: "Cindy", minutes: 75, points: 720 },
  { name: "Jason", minutes: 65, points: 610 },
  { name: "Mia", minutes: 45, points: 520 },
];

export const challenges: TeamChallenge[] = [
  { id: "week-burn", name: "一周燃脂挑战", theme: "减脂", targetLabel: "全队累计完成 500 分钟运动", targetValue: 500, progressValue: 365, unitLabel: "分钟" },
  { id: "dorm-strength", name: "宿舍力量挑战", theme: "增肌", targetLabel: "全队累计完成 20 次力量训练", targetValue: 20, progressValue: 9, unitLabel: "次" },
  { id: "campus-stamina", name: "校园体能挑战", theme: "提升体能", targetLabel: "全队完成 15 次标准 / 挑战任务", targetValue: 15, progressValue: 6, unitLabel: "次" },
  { id: "health-habit", name: "健康习惯挑战", theme: "保持健康", targetLabel: "全队完成 7 天连续打卡", targetValue: 7, progressValue: 4, unitLabel: "天" },
  { id: "all-round", name: "全能运动挑战", theme: "多目标", targetLabel: "覆盖四类训练任务各至少 3 次", targetValue: 12, progressValue: 5, unitLabel: "次" },
];

export const friendLeaders: LeaderboardUser[] = [
  { rank: 1, name: "Alex", level: "Lv.6", points: 860, workouts: 6 },
  { rank: 2, name: "Neil", level: "Lv.5", points: 780, workouts: 5 },
  { rank: 3, name: "Cindy", level: "Lv.5", points: 720, workouts: 5 },
  { rank: 4, name: "Jason", level: "Lv.4", points: 610, workouts: 4 },
  { rank: 5, name: "Mia", level: "Lv.4", points: 592, workouts: 4 },
  { rank: 6, name: "Luca", level: "Lv.4", points: 548, workouts: 3 },
  { rank: 7, name: "Rita", level: "Lv.3", points: 506, workouts: 3 },
];

export const campusLeaders: LeaderboardUser[] = [
  { rank: 1, name: "Rita", level: "Lv.9", points: 1420, workouts: 9 },
  { rank: 2, name: "Alex", level: "Lv.6", points: 860, workouts: 6 },
  { rank: 3, name: "Neil", level: "Lv.5", points: 780, workouts: 5 },
  { rank: 4, name: "Cindy", level: "Lv.5", points: 720, workouts: 5 },
];

export const teamLeaders: LeaderboardTeam[] = [
  { rank: 1, name: "操场冲刺队", members: 5, points: 4200, progress: 96 },
  { rank: 2, name: "篮球燃脂队", members: 6, points: 3900, progress: 88 },
  { rank: 3, name: "宿舍燃脂小队", members: 5, points: 3500, progress: 73 },
];
