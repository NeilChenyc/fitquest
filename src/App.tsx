import {
  Award,
  BadgeCheck,
  CalendarDays,
  Check,
  ChevronRight,
  Dumbbell,
  Flame,
  Home,
  ImagePlus,
  type LucideIcon,
  Medal,
  MessageCircle,
  RefreshCw,
  Rocket,
  Search,
  Swords,
  Trophy,
  Users,
  Wallet,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import { badges, campusLeaders, challenges, friendLeaders, initialFeed, initialTeam, teamLeaders, teamMembers, trainingLibrary } from "./data";
import { allTasksWithReasons, generatePlan } from "./recommendation";
import type { BadgeCategory, Experience, FeedItem, Feeling, GeneratedPlan, Goal, Profile, RecommendedTask, RewardPayload, TaskCategory, TrainingTask } from "./types";
import { bmiLabel, calculateBmi, getLevel, levelProgress, nextLevelXp, planTaskIds, progress, rewardText, unlockedBadges } from "./utils";

type NavKey = "home" | "tasks" | "checkin" | "achievements" | "social";
type TaskTab = "推荐训练" | TaskCategory;
type SocialTab = "好友动态" | "我的小队" | "排行榜";
type BoardTab = "好友榜" | "小队榜" | "校园榜" | "目标榜";
type GoalBoard = "减脂榜" | "增肌榜" | "健康榜" | "体能榜";

const navItems: Array<{ key: NavKey; label: string; icon: LucideIcon }> = [
  { key: "home", label: "首页", icon: Home },
  { key: "tasks", label: "任务", icon: Dumbbell },
  { key: "checkin", label: "打卡", icon: Flame },
  { key: "achievements", label: "成就", icon: Medal },
  { key: "social", label: "社交", icon: Users },
];

const goalOptions: Goal[] = ["减脂", "增肌", "保持健康", "提升体能"];
const experienceOptions: Experience[] = ["新手", "有一定基础", "经常运动"];
const frequencyOptions: Profile["frequency"][] = ["每周 2 次", "每周 3 次", "每周 4 次", "每周 5 次以上"];
const taskTabs: TaskTab[] = ["推荐训练", "有氧运动", "力量训练", "综合训练", "球类运动"];
const badgeTabs: Array<"全部" | BadgeCategory> = ["全部", "连续打卡", "目标成就", "力量成就", "小队成就"];
const socialTabs: SocialTab[] = ["好友动态", "我的小队", "排行榜"];
const boardTabs: BoardTab[] = ["好友榜", "小队榜", "校园榜", "目标榜"];
const goalBoards: GoalBoard[] = ["减脂榜", "增肌榜", "健康榜", "体能榜"];
const feelings: Feeling[] = ["轻松", "正常", "有点累", "很累"];

const defaultProfile: Profile = {
  height: 178,
  weight: 72,
  experience: "有一定基础",
  goals: ["减脂", "保持健康"],
  frequency: "每周 4 次",
  duration: "20-30 分钟",
};

function App() {
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [editingProfile, setEditingProfile] = useState(true);
  const [activeNav, setActiveNav] = useState<NavKey>("home");
  const [taskTab, setTaskTab] = useState<TaskTab>("推荐训练");
  const [badgeTab, setBadgeTab] = useState<"全部" | BadgeCategory>("全部");
  const [socialTab, setSocialTab] = useState<SocialTab>("好友动态");
  const [boardTab, setBoardTab] = useState<BoardTab>("好友榜");
  const [goalBoard, setGoalBoard] = useState<GoalBoard>("减脂榜");
  const [xp, setXp] = useState(420);
  const [coins, setCoins] = useState(120);
  const [streak, setStreak] = useState(5);
  const [team, setTeam] = useState(initialTeam);
  const [feed, setFeed] = useState<FeedItem[]>(initialFeed);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(trainingLibrary[0].id);
  const [actualDuration, setActualDuration] = useState(20);
  const [feeling, setFeeling] = useState<Feeling>("正常");
  const [isPublic, setIsPublic] = useState(true);
  const [checkinImageName, setCheckinImageName] = useState("");
  const [completedTasks, setCompletedTasks] = useState<TrainingTask[]>([]);
  const [extraTodayTasks, setExtraTodayTasks] = useState<TrainingTask[]>([]);
  const [reward, setReward] = useState<RewardPayload | null>(null);
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [teamNotice, setTeamNotice] = useState("");

  const bmi = calculateBmi(profile.height, profile.weight);
  const currentLevel = getLevel(xp);
  const unlocked = unlockedBadges({ streak, completedTasks, goals: profile.goals, joinedTeam: true, badges });
  const selectedTask = trainingLibrary.find((task) => task.id === selectedTaskId) ?? trainingLibrary[0];
  const planIds = planTaskIds(plan?.days ?? []);
  const recommendedReasons = new Map((plan?.recommendations ?? allTasksWithReasons(profile)).map((item) => [item.task.id, item.reason]));

  function completeSetup() {
    const nextPlan = generatePlan(profile);
    setPlan(nextPlan);
    setSelectedTaskId(nextPlan.today.task.id);
    setActualDuration(nextPlan.today.task.duration);
    setEditingProfile(false);
    setActiveNav("home");
  }

  function regeneratePlan() {
    setEditingProfile(true);
  }

  function openCheckin(task: TrainingTask) {
    setSelectedTaskId(task.id);
    setActualDuration(task.duration);
    setActiveNav("checkin");
  }

  function addTodayTraining(task: TrainingTask) {
    setExtraTodayTasks((items) => items.some((item) => item.id === task.id) ? items : [...items, task]);
    setActiveNav("home");
  }

  function completeCheckin() {
    const nextStreak = streak + 1;
    setXp((value) => value + selectedTask.xp);
    setCoins((value) => value + selectedTask.coins);
    setStreak(nextStreak);
    setCompletedTasks((items) => [...items, selectedTask]);
    setTeam((value) => ({ ...value, progressMinutes: value.progressMinutes + actualDuration }));
    setPlan((value) => {
      if (!value) return value;
      const days = value.days.map((day) => day.task.id === selectedTask.id ? { ...day, status: "已完成" as const } : day);
      return { ...value, days, today: days.find((day) => day.id === value.today.id) ?? value.today };
    });
    if (isPublic) {
      setFeed((items) => [{
        id: `feed-${Date.now()}`,
        avatar: "N",
        name: "Neil",
        activity: `完成了 ${actualDuration} 分钟${selectedTask.name}`,
        reward: `+${selectedTask.xp} XP`,
        time: "刚刚",
      }, ...items]);
    }
    setReward({
      task: selectedTask,
      xp: selectedTask.xp,
      coins: selectedTask.coins,
      streak: nextStreak,
      badgeHint: nextStreak < 7 ? `距离「一周挑战者」徽章还差 ${7 - nextStreak} 天` : "已达到「一周挑战者」徽章条件",
    });
  }

  function renderContent() {
    if (editingProfile || !plan) {
      return <SetupPage profile={profile} setProfile={setProfile} bmi={bmi} onSubmit={completeSetup} />;
    }
    if (activeNav === "home") {
      return (
        <Dashboard
          profile={profile}
          plan={plan}
          xp={xp}
          coins={coins}
          streak={streak}
          team={team}
          feed={feed}
          extraTodayTasks={extraTodayTasks}
          level={currentLevel}
          bmi={bmi}
          onCheckin={openCheckin}
          onRegenerate={regeneratePlan}
          onEditProfile={() => setEditingProfile(true)}
        />
      );
    }
    if (activeNav === "tasks") {
      return (
        <TaskCenter
          plan={plan}
          profile={profile}
          tab={taskTab}
          setTab={setTaskTab}
          completedIds={new Set(completedTasks.map((task) => task.id))}
          planIds={planIds}
          onCheckin={openCheckin}
          onAddToday={addTodayTraining}
        />
      );
    }
    if (activeNav === "checkin") {
      return (
        <CheckinPage
          plan={plan}
          selectedTask={selectedTask}
          selectedTaskId={selectedTaskId}
          setSelectedTaskId={(id) => {
            setSelectedTaskId(id);
            setActualDuration(trainingLibrary.find((task) => task.id === id)?.duration ?? 20);
          }}
          actualDuration={actualDuration}
          setActualDuration={setActualDuration}
          feeling={feeling}
          setFeeling={setFeeling}
          isPublic={isPublic}
          setIsPublic={setIsPublic}
          imageName={checkinImageName}
          setImageName={setCheckinImageName}
          reason={recommendedReasons.get(selectedTask.id)}
          onComplete={completeCheckin}
        />
      );
    }
    if (activeNav === "achievements") {
      return (
        <Achievements
          badgesUnlocked={unlocked}
          level={currentLevel}
          streak={streak}
          tab={badgeTab}
          setTab={setBadgeTab}
        />
      );
    }
    return (
      <Social
        tab={socialTab}
        setTab={setSocialTab}
        boardTab={boardTab}
        setBoardTab={setBoardTab}
        goalBoard={goalBoard}
        setGoalBoard={setGoalBoard}
        feed={feed}
        team={team}
        feedback={feedback}
        setFeedback={setFeedback}
        teamNotice={teamNotice}
        setTeamNotice={setTeamNotice}
      />
    );
  }

  return (
    <div className="stage">
      <main className="phone-shell">
        <div className="screen-glow" />
        {renderContent()}
        {!editingProfile && plan && (
          <nav className="bottom-nav" aria-label="主要导航">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button className={activeNav === item.key ? "nav-item active" : "nav-item"} key={item.key} onClick={() => setActiveNav(item.key)}>
                  <Icon size={19} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
        {reward && (
          <RewardModal
            reward={reward}
            onAchievements={() => {
              setReward(null);
              setActiveNav("achievements");
            }}
            onContinue={() => {
              setReward(null);
              setActiveNav("tasks");
            }}
          />
        )}
      </main>
    </div>
  );
}

function SetupPage({ profile, setProfile, bmi, onSubmit }: { profile: Profile; setProfile: (profile: Profile) => void; bmi: number; onSubmit: () => void }) {
  return (
    <section className="page setup-page">
      <div className="brand-block">
        <div className="brand-mark"><Rocket size={23} /></div>
        <p className="eyebrow">FitQuest 校园运动冒险</p>
        <h1>把本周训练变成一条可完成的任务线</h1>
        <p className="subcopy">填写基础信息，系统会从固定训练库里生成一周计划。</p>
      </div>

      <Card className="setup-card">
        <div className="field-grid two">
          <NumberField label="身高" suffix="cm" value={profile.height} onChange={(height) => setProfile({ ...profile, height })} />
          <NumberField label="体重" suffix="kg" value={profile.weight} onChange={(weight) => setProfile({ ...profile, weight })} />
        </div>
        <div className="bmi-strip">
          <div>
            <span>BMI</span>
            <strong>{bmi || "--"}</strong>
          </div>
          <Tag tone="teal">状态：{bmiLabel(bmi)}</Tag>
        </div>
        <p className="micro-note">BMI 仅用于任务强度参考，不作为医疗判断。</p>
      </Card>

      <ChoiceBlock title="运动经验" options={experienceOptions} selected={[profile.experience]} onToggle={(value) => setProfile({ ...profile, experience: value as Experience })} />
      <ChoiceBlock
        title="运动目标"
        options={goalOptions}
        selected={profile.goals}
        multi
        onToggle={(value) => {
          const goal = value as Goal;
          const goals = profile.goals.includes(goal) ? profile.goals.filter((item) => item !== goal) : [...profile.goals, goal];
          setProfile({ ...profile, goals: goals.length ? goals : [goal] });
        }}
      />
      <ChoiceBlock title="每周运动频率" options={frequencyOptions} selected={[profile.frequency]} onToggle={(value) => setProfile({ ...profile, frequency: value as Profile["frequency"] })} />
      <Button className="primary-action" onClick={onSubmit}>生成我的训练计划 <ChevronRight size={18} /></Button>
    </section>
  );
}

function Dashboard(props: {
  profile: Profile;
  plan: GeneratedPlan;
  xp: number;
  coins: number;
  streak: number;
  team: typeof initialTeam;
  feed: FeedItem[];
  extraTodayTasks: TrainingTask[];
  level: ReturnType<typeof getLevel>;
  bmi: number;
  onCheckin: (task: TrainingTask) => void;
  onRegenerate: () => void;
  onEditProfile: () => void;
}) {
  const { profile, plan, xp, coins, streak, team, feed, extraTodayTasks, level, bmi, onCheckin, onRegenerate, onEditProfile } = props;
  return (
    <section className="page dashboard">
      <Header title="今日状态" subtitle="Neil 的校园运动任务板" />
      <Card className="hero-status">
        <div className="status-top">
          <div>
            <p className="eyebrow">Neil</p>
            <h2>Lv.{level.level} {level.title}</h2>
          </div>
          <div className="coin-pill"><Wallet size={16} /> {coins}</div>
        </div>
        <ProgressBar value={levelProgress(xp)} />
        <div className="stat-row">
          <span>XP：{xp} / {nextLevelXp(xp)}</span>
          <span><Flame size={15} /> 连续 {streak} 天</span>
        </div>
        <div className="profile-tags">
          <Tag>身高 {profile.height} cm</Tag>
          <Tag>体重 {profile.weight} kg</Tag>
          <Tag>BMI {bmi}</Tag>
          {profile.goals.map((goal) => <Tag tone="teal" key={goal}>{goal}</Tag>)}
        </div>
      </Card>

      <Card>
        <SectionTitle icon={BadgeCheck} title="AI 推荐计划" action={<button className="text-button" onPointerDown={onRegenerate} onClick={onRegenerate}><RefreshCw size={14} /> 重新生成</button>} />
        <div className="plan-copy">
          <strong>当前目标：{plan.goalSummary}</strong>
          <span>AI 推荐计划：{plan.weeklyStatement}</span>
          <span>本周重点：{plan.weeklyFocus}</span>
        </div>
        <Button variant="ghost" onClick={onEditProfile}>调整目标</Button>
      </Card>

      <Card className="today-card">
        <SectionTitle icon={CalendarDays} title="今日训练" />
        <TaskMini task={plan.today.task} reason={plan.today.reason} status={plan.today.status} />
        <Button onClick={() => onCheckin(plan.today.task)}>去打卡 <ChevronRight size={17} /></Button>
        {extraTodayTasks.length > 0 && (
          <div className="today-added-list">
            {extraTodayTasks.map((task) => (
              <div className="today-added-row" key={task.id}>
                <div>
                  <strong>{task.name}</strong>
                  <span>{task.category} · {task.duration} 分钟</span>
                </div>
                <button onClick={() => onCheckin(task)}>去打卡</button>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <SectionTitle icon={CalendarDays} title="一周计划" />
        <div className="week-list">
          {plan.days.map((day) => (
            <div className="week-row" key={day.id}>
              <span className="day-dot">{day.day}</span>
              <strong>{day.task.name}</strong>
              <small>{day.task.category}</small>
              <Tag tone={day.status === "已完成" ? "green" : "muted"}>{day.status}</Tag>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <SectionTitle icon={Users} title={team.name} />
        <div className="team-line">
          <span>当前挑战：{team.challenge}</span>
          <strong>第 {team.rank} 名</strong>
        </div>
        <ProgressBar value={progress(team.progressMinutes, team.targetMinutes)} tone="orange" />
        <p className="micro-note">本周目标：累计完成 {team.targetMinutes} 分钟运动 · 当前 {team.progressMinutes} / {team.targetMinutes} 分钟</p>
      </Card>

      <Card>
        <SectionTitle icon={MessageCircle} title="好友动态" />
        <div className="feed-compact">
          {feed.slice(0, 2).map((item) => <p key={item.id}>{item.name} {item.activity}，获得 {item.reward}</p>)}
        </div>
      </Card>
    </section>
  );
}

function TaskCenter({ plan, profile, tab, setTab, completedIds, planIds, onCheckin, onAddToday }: {
  plan: GeneratedPlan;
  profile: Profile;
  tab: TaskTab;
  setTab: (tab: TaskTab) => void;
  completedIds: Set<string>;
  planIds: Set<string>;
  onCheckin: (task: TrainingTask) => void;
  onAddToday: (task: TrainingTask) => void;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const visible: RecommendedTask[] = useMemo(() => {
    if (tab === "推荐训练") return plan.recommendations;
    return allTasksWithReasons(profile).filter((item) => item.task.category === tab);
  }, [plan, profile, tab]);
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return allTasksWithReasons(profile).filter(({ task }) => (
      task.name.toLowerCase().includes(query) ||
      task.category.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query)
    )).slice(0, 6);
  }, [profile, searchQuery]);
  return (
    <section className="page checkin-page">
      <Header
        title="训练中心"
        subtitle="完整训练库"
        action={<button className="icon-action" aria-label="搜索训练" onClick={() => setSearchOpen((value) => !value)}><Search size={18} /></button>}
      />
      {searchOpen && (
        <Card className="search-panel">
          <label className="input-label">搜索训练</label>
          <input className="search-input" autoFocus value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="输入训练名称、类型或关键词" />
          <div className="search-results">
            {searchQuery.trim() && searchResults.length === 0 && <p className="micro-note">没有找到匹配训练</p>}
            {searchResults.map(({ task, reason }) => (
              <button key={task.id} onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
                onCheckin(task);
              }}>
                <strong>{task.name}</strong>
                <span>{task.category} · {task.duration} 分钟 · {rewardText(task)}</span>
                <small>{reason}</small>
              </button>
            ))}
          </div>
        </Card>
      )}
      <Tabs items={taskTabs} active={tab} onChange={(item) => setTab(item as TaskTab)} />
      <div className="task-list">
        {visible.map(({ task, reason }) => (
          <TaskCard
            key={task.id}
            task={task}
            reason={tab === "推荐训练" ? reason : undefined}
            status={completedIds.has(task.id) ? "已完成" : planIds.has(task.id) ? "未完成" : "未开始"}
            onClick={() => onCheckin(task)}
            onAddToday={() => onAddToday(task)}
          />
        ))}
      </div>
    </section>
  );
}

function CheckinPage(props: {
  plan: GeneratedPlan;
  selectedTask: TrainingTask;
  selectedTaskId: string;
  setSelectedTaskId: (id: string) => void;
  actualDuration: number;
  setActualDuration: (value: number) => void;
  feeling: Feeling;
  setFeeling: (value: Feeling) => void;
  isPublic: boolean;
  setIsPublic: (value: boolean) => void;
  imageName: string;
  setImageName: (value: string) => void;
  reason?: string;
  onComplete: () => void;
}) {
  const { plan, selectedTask, selectedTaskId, setSelectedTaskId, actualDuration, setActualDuration, feeling, setFeeling, isPublic, setIsPublic, imageName, setImageName, reason, onComplete } = props;
  const taskOptions = [...plan.days.map((day) => day.task), ...trainingLibrary.filter((task) => !plan.days.some((day) => day.task.id === task.id))];
  return (
    <section className="page">
      <Header title="运动打卡" subtitle="完成任务，领取即时奖励" />
      <Card>
        <label className="input-label">选择任务</label>
        <select className="select" value={selectedTaskId} onChange={(event) => setSelectedTaskId(event.target.value)}>
          {taskOptions.map((task) => <option key={task.id} value={task.id}>{task.name} · {task.duration} 分钟</option>)}
        </select>
      </Card>
      <Card className="today-card">
        <TaskMini task={selectedTask} reason={reason} status="进行中" />
      </Card>
      <Card>
        <div className="field-grid two checkin-details">
          <label className="number-field">
            <span>实际运动时长</span>
            <input type="number" min={1} value={actualDuration} onChange={(event) => setActualDuration(Number(event.target.value))} />
            <small>分钟</small>
          </label>
          <div className="checkin-side-tools">
            <button className={isPublic ? "public-pill active" : "public-pill"} onClick={() => setIsPublic(!isPublic)}>
              {isPublic ? "公开动态" : "仅自己看"}
            </button>
            <label className="upload-box">
              <ImagePlus size={20} />
              <span>{imageName || "上传打卡图片"}</span>
              <input type="file" accept="image/*" onChange={(event) => setImageName(event.target.files?.[0]?.name ?? "")} />
            </label>
          </div>
        </div>
        <div className="feeling-group">
          {feelings.map((item) => <button key={item} className={feeling === item ? "choice selected" : "choice"} onClick={() => setFeeling(item)}>{item}</button>)}
        </div>
      </Card>
      <Button className="primary-action" onClick={onComplete}>完成打卡 <Check size={18} /></Button>
    </section>
  );
}

function Achievements({ badgesUnlocked, level, streak, tab, setTab }: {
  badgesUnlocked: typeof badges;
  level: ReturnType<typeof getLevel>;
  streak: number;
  tab: "全部" | BadgeCategory;
  setTab: (tab: "全部" | BadgeCategory) => void;
}) {
  const unlockedIds = new Set(badgesUnlocked.map((badge) => badge.id));
  const visible = tab === "全部" ? badges : badges.filter((badge) => badge.category === tab);
  return (
    <section className="page">
      <Header title="成就徽章" subtitle="把坚持看得见" />
      <Card className="achievement-summary">
        <div>
          <span>已解锁徽章</span>
          <strong>{badgesUnlocked.length} / {badges.length}</strong>
        </div>
        <div>
          <span>当前称号</span>
          <strong>{level.title}</strong>
        </div>
        <div>
          <span>最近解锁</span>
          <strong>{badgesUnlocked[badgesUnlocked.length - 1]?.name ?? "三日坚持者"}</strong>
        </div>
        <div>
          <span>连续打卡</span>
          <strong>{streak} 天</strong>
        </div>
      </Card>
      <Tabs items={badgeTabs} active={tab} onChange={(item) => setTab(item as "全部" | BadgeCategory)} />
      <div className="badge-grid">
        {visible.map((badge) => {
          const isUnlocked = unlockedIds.has(badge.id);
          return (
            <Card className={isUnlocked ? "badge-card unlocked" : "badge-card"} key={badge.id}>
              <div className="badge-icon">{badge.icon}</div>
              <strong>{badge.name}</strong>
              <p>{badge.condition}</p>
              <div className="badge-meta">
                <Tag tone={isUnlocked ? "green" : "muted"}>{isUnlocked ? "已解锁" : "未解锁"}</Tag>
                <Tag tone={badge.rarity === "史诗" ? "orange" : "teal"}>{badge.rarity}</Tag>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

function Social(props: {
  tab: SocialTab;
  setTab: (tab: SocialTab) => void;
  boardTab: BoardTab;
  setBoardTab: (tab: BoardTab) => void;
  goalBoard: GoalBoard;
  setGoalBoard: (tab: GoalBoard) => void;
  feed: FeedItem[];
  team: typeof initialTeam;
  feedback: Record<string, string>;
  setFeedback: (feedback: Record<string, string>) => void;
  teamNotice: string;
  setTeamNotice: (value: string) => void;
}) {
  const { tab, setTab, boardTab, setBoardTab, goalBoard, setGoalBoard, feed, team, feedback, setFeedback, teamNotice, setTeamNotice } = props;
  return (
    <section className="page">
      <Header title="我的搭子" subtitle="小队、好友与排行榜" />
      <Tabs items={socialTabs} active={tab} onChange={(item) => setTab(item as SocialTab)} />
      {tab === "好友动态" && (
        <div className="task-list">
          {feed.map((item) => (
            <Card key={item.id} className="feed-card">
              <div className="feed-head">
                <div className="avatar">{item.avatar}</div>
                <div><strong>{item.name}</strong><p>{item.time}</p></div>
              </div>
              <p>{item.activity}</p>
              <Tag tone="orange">{item.reward}</Tag>
              <div className="feed-actions">
                {["点赞", "鼓励一下", "邀请 PK"].map((action) => (
                  <button key={action} onClick={() => setFeedback({ ...feedback, [`${item.id}-${action}`]: action === "点赞" ? "已点赞" : action === "鼓励一下" ? "已发送鼓励" : "PK 邀请已发送" })}>
                    {feedback[`${item.id}-${action}`] ?? action}
                  </button>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
      {tab === "我的小队" && (
        <div className="task-list">
          <Card>
            <SectionTitle icon={Swords} title={team.name} />
            <div className="team-line"><span>成员数量：{team.members} 人</span><strong>第 {team.rank} 名</strong></div>
            <p>当前挑战：{team.challenge}</p>
            <ProgressBar value={progress(team.progressMinutes, team.targetMinutes)} tone="orange" />
            <p className="micro-note">本周目标：累计完成 {team.targetMinutes} 分钟运动 · 当前 {team.progressMinutes} / {team.targetMinutes}</p>
            <div className="feed-actions">
              <button onClick={() => setTeamNotice("邀请链接已生成：fitquest.team/neil")}>邀请好友</button>
              <button onClick={() => setTeamNotice("挑战选择弹窗已展示")}>发起挑战</button>
              <button onClick={() => setTeamNotice("已提醒未完成任务的队友")}>提醒队友</button>
            </div>
            {teamNotice && <p className="notice">{teamNotice}</p>}
          </Card>
          <Card>
            <SectionTitle icon={Trophy} title="成员贡献榜" />
            <RankRows rows={teamMembers.map((member, index) => ({ left: `${index + 1}. ${member.name}`, mid: `${member.minutes} 分钟`, right: `${member.points}` }))} />
          </Card>
          <Card>
            <SectionTitle icon={Award} title="小队挑战" />
            {challenges.map((challenge) => <div className="challenge-row" key={challenge.name}><strong>{challenge.name}</strong><span>{challenge.theme}</span><p>{challenge.target}</p></div>)}
          </Card>
        </div>
      )}
      {tab === "排行榜" && (
        <div className="task-list">
          <Tabs items={boardTabs} active={boardTab} onChange={(item) => setBoardTab(item as BoardTab)} />
          {boardTab === "目标榜" && <Tabs items={goalBoards} active={goalBoard} onChange={(item) => setGoalBoard(item as GoalBoard)} />}
          <Card>
            <SectionTitle icon={Trophy} title={boardTab === "目标榜" ? goalBoard : boardTab} />
            <Leaderboard boardTab={boardTab} goalBoard={goalBoard} />
          </Card>
        </div>
      )}
    </section>
  );
}

function Leaderboard({ boardTab, goalBoard }: { boardTab: BoardTab; goalBoard: GoalBoard }) {
  if (boardTab === "小队榜") {
    return <RankRows rows={teamLeaders.map((team) => ({ left: `${team.rank}. ${team.name}`, mid: `${team.members} 人`, right: `${team.progress}%` }))} />;
  }
  const source = boardTab === "校园榜" ? campusLeaders : friendLeaders;
  const label = goalBoard === "增肌榜" ? "力量积分" : goalBoard === "健康榜" ? "习惯分" : goalBoard === "体能榜" ? "挑战分" : "本周积分";
  return <RankRows rows={source.map((user) => ({ left: `${user.rank}. ${user.name}`, mid: `${user.level} · ${user.workouts} 次`, right: `${label} ${user.points}` }))} />;
}

function RankRows({ rows }: { rows: Array<{ left: string; mid: string; right: string }> }) {
  return <div className="rank-list">{rows.map((row) => <div className="rank-row" key={row.left}><strong>{row.left}</strong><span>{row.mid}</span><b>{row.right}</b></div>)}</div>;
}

function TaskCard({ task, reason, status, onClick, onAddToday }: { task: TrainingTask; reason?: string; status: string; onClick: () => void; onAddToday: () => void }) {
  return (
    <Card className="task-card">
      <TaskMini task={task} reason={reason} status={status} plainReward hideStatus />
      <Button variant={status === "已完成" ? "ghost" : "solid"} onClick={status === "已完成" ? onAddToday : onClick}>{status === "已完成" ? "添加到今日训练" : status === "未开始" ? "开始任务" : "去打卡"}</Button>
    </Card>
  );
}

function TaskMini({ task, reason, status, plainReward = false, hideStatus = false }: { task: TrainingTask; reason?: string; status: string; plainReward?: boolean; hideStatus?: boolean }) {
  return (
    <div className="task-mini">
      <div className="task-head">
        <div>
          <h3>{task.name}</h3>
          <span>{task.category} · {task.duration} 分钟</span>
        </div>
        <Tag tone={task.difficulty === "挑战" ? "orange" : task.difficulty === "轻松" ? "green" : "teal"}>{task.difficulty}</Tag>
      </div>
      <p>{task.description}</p>
      {reason && <p className="ai-reason">AI 推荐理由：{reason}</p>}
      <div className="task-foot">
        {plainReward ? <span className="reward-plain">{rewardText(task)}</span> : <Tag tone="orange">{rewardText(task)}</Tag>}
        {!hideStatus && <Tag tone={status === "已完成" ? "green" : "muted"}>{status}</Tag>}
      </div>
    </div>
  );
}

function RewardModal({ reward, onAchievements, onContinue }: { reward: RewardPayload; onAchievements: () => void; onContinue: () => void }) {
  return (
    <div className="modal-backdrop">
      <div className="reward-modal">
        <div className="reward-burst"><Flame size={30} /></div>
        <h2>任务完成！</h2>
        <p>你完成了「{reward.task.name}」</p>
        <div className="reward-grid">
          <strong>+{reward.xp} XP</strong>
          <strong>+{reward.coins} 金币</strong>
          <strong>连续打卡 +1</strong>
        </div>
        <p className="micro-note">{reward.badgeHint}</p>
        <div className="modal-actions">
          <Button onClick={onAchievements}>查看成就</Button>
          <Button variant="ghost" onClick={onContinue}>继续运动</Button>
        </div>
      </div>
    </div>
  );
}

function Header({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return <header className={action ? "page-header with-action" : "page-header"}><div><p className="eyebrow">FitQuest</p><h1>{title}</h1><span>{subtitle}</span></div>{action}</header>;
}

function SectionTitle({ icon: Icon, title, action }: { icon: LucideIcon; title: string; action?: ReactNode }) {
  return <div className="section-title"><div><Icon size={18} /><strong>{title}</strong></div>{action}</div>;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function Button({ children, onClick, variant = "solid", className = "" }: { children: ReactNode; onClick: () => void; variant?: "solid" | "ghost"; className?: string }) {
  return <button className={`button ${variant} ${className}`} onClick={onClick}>{children}</button>;
}

function Tag({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "teal" | "orange" | "green" }) {
  return <span className={`tag ${tone}`}>{children}</span>;
}

function ProgressBar({ value, tone = "teal" }: { value: number; tone?: "teal" | "orange" }) {
  return <div className={`progress ${tone}`}><span style={{ width: `${value}%` }} /></div>;
}

function Tabs({ items, active, onChange }: { items: readonly string[]; active: string; onChange: (item: string) => void }) {
  return <div className="tabs">{items.map((item) => <button key={item} className={active === item ? "active" : ""} onClick={() => onChange(item)}>{item}</button>)}</div>;
}

function NumberField({ label, suffix, value, onChange }: { label: string; suffix: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="number-field">
      <span>{label}</span>
      <input type="number" value={value} onChange={(event) => onChange(Number(event.target.value))} />
      <small>{suffix}</small>
    </label>
  );
}

function ChoiceBlock({ title, options, selected, multi = false, onToggle }: { title: string; options: readonly string[]; selected: string[]; multi?: boolean; onToggle: (value: string) => void }) {
  return (
    <Card className="choice-block">
      <div className="choice-title"><strong>{title}</strong>{multi && <span>可多选</span>}</div>
      <div className="choice-grid">
        {options.map((option) => <button key={option} className={selected.includes(option) ? "choice selected" : "choice"} onClick={() => onToggle(option)}>{option}</button>)}
      </div>
    </Card>
  );
}

export { App };
