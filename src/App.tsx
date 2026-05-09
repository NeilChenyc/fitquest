import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronRight,
  Dumbbell,
  Footprints,
  Flame,
  Home,
  ImagePlus,
  Medal,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Star,
  Trophy,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import neilSprite from "./assets/neil-sprite.svg";
import alexSprite from "./assets/alex-sprite.svg";
import cindySprite from "./assets/cindy-sprite.svg";
import miaSprite from "./assets/mia-sprite.svg";
import {
  badges,
  challenges,
  friendLeaders,
  initialFeed,
  initialFriends,
  initialTeam,
  levels,
  teamMembers,
  trainingLibrary,
} from "./data";
import { allTasksWithReasons, generatePlan } from "./recommendation";
import type {
  Badge,
  BadgeCategory,
  ChallengeDraft,
  Experience,
  FeedItem,
  Feeling,
  Friend,
  FriendRequestDraft,
  GeneratedPlan,
  Goal,
  LeaderboardUser,
  Profile,
  RecommendedTask,
  RewardPayload,
  TaskCategory,
  TrainingTask,
  WeekEntry,
} from "./types";
import {
  bmiLabel,
  calculateBmi,
  getLevel,
  levelProgress,
  nextLevelXp,
  planTaskIds,
  progress,
  rewardText,
  unlockedBadges,
} from "./utils";

type NavKey = "home" | "tasks" | "profile";
type HomeTab = "today" | "plan";
type TaskTab = "推荐训练" | TaskCategory;
type ProfileTab = "achievements" | "friends" | "ranking";

const navItems: Array<{ key: NavKey; label: string; icon: LucideIcon }> = [
  { key: "home", label: "首页", icon: Home },
  { key: "tasks", label: "训练", icon: Dumbbell },
  { key: "profile", label: "我的", icon: Users },
];

const goalOptions: Goal[] = ["减脂", "增肌", "保持健康", "提升体能"];
const experienceOptions: Experience[] = ["新手", "有一定基础", "经常运动"];
const frequencyOptions: Profile["frequency"][] = ["每周 2 次", "每周 3 次", "每周 4 次", "每周 5 次以上"];
const taskTabs: TaskTab[] = ["推荐训练", "有氧运动", "力量训练", "综合训练", "球类运动"];
const badgeTabs: BadgeCategory[] = ["连续打卡", "目标成就", "小队成就"];
const feelings: Feeling[] = ["轻松", "正常", "有点累", "很累"];
const showcaseBadgeIds = ["first", "three-days", "team-core", "fat-start", "strength-rookie", "week"] as const;
const showcaseBadgeIcons: Record<string, LucideIcon> = {
  first: Sparkles,
  "three-days": Flame,
  "team-core": Shield,
  "fat-start": Footprints,
  "strength-rookie": Dumbbell,
  week: Medal,
};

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
  const [homeTab, setHomeTab] = useState<HomeTab>("today");
  const [taskTab, setTaskTab] = useState<TaskTab>("推荐训练");
  const [profileTab, setProfileTab] = useState<ProfileTab>("achievements");
  const [badgeTab, setBadgeTab] = useState<BadgeCategory>("连续打卡");
  const [xp, setXp] = useState(420);
  const [streak, setStreak] = useState(5);
  const [team, setTeam] = useState(initialTeam);
  const [feed, setFeed] = useState<FeedItem[]>(initialFeed);
  const [friends, setFriends] = useState<Friend[]>(initialFriends);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(trainingLibrary[0].id);
  const [actualDuration, setActualDuration] = useState(20);
  const [feeling, setFeeling] = useState<Feeling>("正常");
  const [isPublic, setIsPublic] = useState(true);
  const [checkinImageName, setCheckinImageName] = useState("");
  const [checkinOpen, setCheckinOpen] = useState(false);
  const [completedTasks, setCompletedTasks] = useState<TrainingTask[]>([]);
  const [extraTodayTasks, setExtraTodayTasks] = useState<TrainingTask[]>([]);
  const [reward, setReward] = useState<RewardPayload | null>(null);
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const [teamNotice, setTeamNotice] = useState("");
  const [friendDialogOpen, setFriendDialogOpen] = useState(false);
  const [challengeDialogOpen, setChallengeDialogOpen] = useState(false);
  const [friendDraft, setFriendDraft] = useState<FriendRequestDraft>({ name: "", note: "" });
  const [challengeDraft, setChallengeDraft] = useState<ChallengeDraft>({ challengeId: initialTeam.challengeId });

  const bmi = calculateBmi(profile.height, profile.weight);
  const currentLevel = getLevel(xp);
  const selectedTask = trainingLibrary.find((task) => task.id === selectedTaskId) ?? trainingLibrary[0];
  const completedIds = useMemo(() => new Set(completedTasks.map((task) => task.id)), [completedTasks]);
  const unlocked = unlockedBadges({ streak, completedTasks, goals: profile.goals, joinedTeam: true, badges });
  const planIds = planTaskIds(plan?.days ?? []);
  const recommendedReasons = new Map((plan?.recommendations ?? allTasksWithReasons(profile)).map((item) => [item.task.id, item.reason]));
  const todayEntries = plan ? buildTodayEntries(plan, extraTodayTasks, completedIds) : [];
  const completedToday = todayEntries.some((entry) => entry.status === "已完成");
  const visibleWeek = plan ? buildVisibleWeek(plan, extraTodayTasks, completedIds) : [];

  function completeSetup() {
    const nextPlan = generatePlan(profile);
    setPlan(nextPlan);
    setSelectedTaskId(nextPlan.today.task.id);
    setActualDuration(nextPlan.today.task.duration);
    setEditingProfile(false);
    setActiveNav("home");
    setHomeTab("today");
  }

  function regeneratePlan() {
    setEditingProfile(true);
    setCheckinOpen(false);
  }

  function openCheckin(task: TrainingTask) {
    setSelectedTaskId(task.id);
    setActualDuration(task.duration);
    setCheckinOpen(true);
  }

  function closeCheckin() {
    setCheckinOpen(false);
  }

  function addTodayTraining(task: TrainingTask) {
    setExtraTodayTasks((items) => items.some((item) => item.id === task.id) ? items : [...items, task]);
    setActiveNav("home");
    setHomeTab("today");
  }

  function completeCheckin() {
    const nextStreak = streak + 1;
    setXp((value) => value + selectedTask.xp);
    setStreak(nextStreak);
    setCompletedTasks((items) => [...items, selectedTask]);
    setTeam((value) => {
      const increment = challengeProgressIncrement(value.challengeId, selectedTask, actualDuration);
      return {
        ...value,
        progressValue: Math.min(value.targetValue, value.progressValue + increment),
      };
    });
    setPlan((value) => updatePlanStatus(value, selectedTask.id));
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
      streak: nextStreak,
      badgeHint: nextStreak < 7 ? `距离「一周挑战者」徽章还差 ${7 - nextStreak} 天` : "已达到「一周挑战者」徽章条件",
    });
  }

  function submitFriend() {
    const name = friendDraft.name.trim();
    if (!name) return;
    const note = friendDraft.note.trim() || "刚加入你的运动搭子列表";
    setFriends((items) => [{
      id: `friend-${Date.now()}`,
      name,
      avatar: name.slice(0, 1).toUpperCase(),
      note,
      status: "刚刚添加",
    }, ...items]);
    setFriendDraft({ name: "", note: "" });
    setFriendDialogOpen(false);
    setTeamNotice(`${name} 已加入好友列表`);
  }

  function submitChallenge() {
    const nextChallenge = challenges.find((item) => item.id === challengeDraft.challengeId);
    if (!nextChallenge) return;
    setTeam((value) => ({
      ...value,
      challengeId: nextChallenge.id,
      challenge: nextChallenge.name,
      targetLabel: nextChallenge.targetLabel,
      targetValue: nextChallenge.targetValue,
      progressValue: nextChallenge.progressValue,
      unitLabel: nextChallenge.unitLabel,
    }));
    setChallengeDialogOpen(false);
    setTeamNotice(`${nextChallenge.name} 已发布到小队`);
  }

  function renderContent() {
    if (editingProfile || !plan) {
      return <SetupPage profile={profile} setProfile={setProfile} bmi={bmi} onSubmit={completeSetup} />;
    }

    if (checkinOpen) {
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
          onClose={closeCheckin}
        />
      );
    }

    if (activeNav === "home") {
      return (
        <HomePage
          tab={homeTab}
          setTab={setHomeTab}
          streak={streak}
          completedToday={completedToday}
          level={currentLevel}
          xp={xp}
          profile={profile}
          bmi={bmi}
          plan={plan}
          todayEntries={todayEntries}
          visibleWeek={visibleWeek}
          badgesUnlocked={unlocked}
          team={team}
          feed={feed}
          onCheckin={openCheckin}
          onRegenerate={regeneratePlan}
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
          completedIds={completedIds}
          planIds={planIds}
          onCheckin={openCheckin}
          onAddToday={addTodayTraining}
        />
      );
    }

    return (
      <ProfilePage
        tab={profileTab}
        setTab={setProfileTab}
        badgeTab={badgeTab}
        setBadgeTab={setBadgeTab}
        level={currentLevel}
        xp={xp}
        profile={profile}
        bmi={bmi}
        streak={streak}
        badgesUnlocked={unlocked}
        feed={feed}
        team={team}
        friends={friends}
        feedback={feedback}
        setFeedback={setFeedback}
        teamNotice={teamNotice}
        onOpenFriendDialog={() => setFriendDialogOpen(true)}
        onOpenChallengeDialog={() => setChallengeDialogOpen(true)}
      />
    );
  }

  return (
    <div className="stage">
      <main className="phone-shell">
        <div className="screen-glow" />
        {renderContent()}
        {!editingProfile && plan && !checkinOpen && (
          <BottomNav items={navItems} active={activeNav} onChange={setActiveNav} />
        )}

        {reward && (
          <RewardModal
            reward={reward}
            onAchievements={() => {
              setReward(null);
              setCheckinOpen(false);
              setActiveNav("profile");
              setProfileTab("achievements");
            }}
            onContinue={() => {
              setReward(null);
              setCheckinOpen(false);
              setActiveNav("tasks");
            }}
          />
        )}

        {friendDialogOpen && (
          <SheetModal
            title="添加好友"
            subtitle="记录一个新的训练搭子"
            onClose={() => setFriendDialogOpen(false)}
            footer={(
              <>
                <Button variant="ghost" onClick={() => setFriendDialogOpen(false)}>取消</Button>
                <Button onClick={submitFriend}>确认添加</Button>
              </>
            )}
          >
            <label className="input-stack">
              <span>好友昵称</span>
              <input value={friendDraft.name} onChange={(event) => setFriendDraft({ ...friendDraft, name: event.target.value })} placeholder="例如：Luna" />
            </label>
            <label className="input-stack">
              <span>备注</span>
              <input value={friendDraft.note} onChange={(event) => setFriendDraft({ ...friendDraft, note: event.target.value })} placeholder="例如：周三晚固定健身房" />
            </label>
          </SheetModal>
        )}

        {challengeDialogOpen && (
          <SheetModal
            title="添加小队挑战"
            subtitle="为本周换一个新的目标节奏"
            onClose={() => setChallengeDialogOpen(false)}
            footer={(
              <>
                <Button variant="ghost" onClick={() => setChallengeDialogOpen(false)}>取消</Button>
                <Button onClick={submitChallenge}>发布挑战</Button>
              </>
            )}
          >
            <label className="input-stack">
              <span>挑战主题</span>
              <select value={challengeDraft.challengeId} onChange={(event) => setChallengeDraft({ challengeId: event.target.value })}>
                {challenges.map((challenge) => <option key={challenge.id} value={challenge.id}>{challenge.name}</option>)}
              </select>
            </label>
            <div className="challenge-preview">
              <strong>{(challenges.find((item) => item.id === challengeDraft.challengeId) ?? challenges[0]).name}</strong>
              <p>{(challenges.find((item) => item.id === challengeDraft.challengeId) ?? challenges[0]).targetLabel}</p>
            </div>
          </SheetModal>
        )}
      </main>
    </div>
  );
}

function SetupPage({ profile, setProfile, bmi, onSubmit }: { profile: Profile; setProfile: (profile: Profile) => void; bmi: number; onSubmit: () => void }) {
  return (
    <section className="page setup-page">
      <div className="brand-block brand-block-refined">
        <div className="brand-lockup">
          <strong>FITQUEST</strong>
          <span>校园运动冒险</span>
        </div>
        <h1>生成你的专属训练计划</h1>
        <p className="subcopy">填写信息，让AI帮你生成一周训练计划</p>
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

function HomePage(props: {
  tab: HomeTab;
  setTab: (tab: HomeTab) => void;
  streak: number;
  completedToday: boolean;
  level: ReturnType<typeof getLevel>;
  xp: number;
  profile: Profile;
  bmi: number;
  plan: GeneratedPlan;
  todayEntries: Array<{ task: TrainingTask; reason?: string; status: string }>;
  visibleWeek: GeneratedPlan["week"];
  badgesUnlocked: typeof badges;
  team: typeof initialTeam;
  feed: FeedItem[];
  onCheckin: (task: TrainingTask) => void;
  onRegenerate: () => void;
}) {
  const { tab, setTab, streak, completedToday, level, xp, profile, bmi, plan, todayEntries, visibleWeek, badgesUnlocked, team, feed, onCheckin, onRegenerate } = props;

  return (
    <section className="page home-page">
      <AppHeader title="Hi, Neil" subtitle={`今天适合完成一次 ${plan.today.task.duration} 分钟训练`} trailing={<StreakPill streak={streak} />} />
      <TextTabs
        items={[
          { value: "today", label: "今日状态" },
          { value: "plan", label: "运动计划" },
        ]}
        active={tab}
        onChange={(value) => setTab(value as HomeTab)}
      />

      {tab === "today" ? (
        <>
          <StreakCalendar streak={streak} completedToday={completedToday} />

          <div className="today-stack">
            {todayEntries.map((entry, index) => (
              <WorkoutCard
                key={entry.task.id}
                task={entry.task}
                reason={entry.reason}
                status={entry.status}
                compact={index > 0}
                onAction={() => onCheckin(entry.task)}
                actionLabel={entry.status === "已完成" ? "已完成" : "去打卡"}
                actionDisabled={entry.status === "已完成"}
              />
            ))}
          </div>

          <TeamProgressCard team={team} />
          <ActivityList items={feed.slice(0, 3)} />
        </>
      ) : (
        <>
          <PixelAvatarShowcase
            level={level}
            xp={xp}
            profile={profile}
            bmi={bmi}
            streak={streak}
            badgesUnlocked={badgesUnlocked}
            variant="plan"
          />

          <WeeklyPlanList
            plan={plan}
            week={visibleWeek}
            onRegenerate={onRegenerate}
          />
        </>
      )}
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
    <section className="page training-page">
      <AppHeader
        title="训练中心"
        subtitle="推荐训练与完整训练库"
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
      <TextTabs items={taskTabs.map((item) => ({ value: item, label: item }))} active={tab} onChange={(item) => setTab(item as TaskTab)} />
      <div className="task-list">
        {visible.map(({ task, reason }) => (
          <WorkoutCard
            key={task.id}
            task={task}
            reason={tab === "推荐训练" ? reason : undefined}
            status={completedIds.has(task.id) ? "已完成" : planIds.has(task.id) ? "未完成" : "未开始"}
            compact
            onAction={() => onAddToday(task)}
            actionLabel="今日加练"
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
  onClose: () => void;
}) {
  const { plan, selectedTask, selectedTaskId, setSelectedTaskId, actualDuration, setActualDuration, feeling, setFeeling, isPublic, setIsPublic, imageName, setImageName, reason, onComplete, onClose } = props;
  const taskOptions = [
    ...plan.week.flatMap((day) => day.entries.filter((entry) => entry.task).map((entry) => entry.task as TrainingTask)),
    ...trainingLibrary.filter((task) => !plan.week.some((day) => day.entries.some((entry) => entry.task?.id === task.id))),
  ].filter((task, index, items) => items.findIndex((item) => item.id === task.id) === index);

  return (
    <section className="page">
      <AppHeader title="运动打卡" subtitle="完成任务，领取即时奖励" action={<button className="icon-action" onClick={onClose} aria-label="返回"><ArrowLeft size={18} /></button>} />
      <Card>
        <label className="input-label">选择任务</label>
        <select className="select" value={selectedTaskId} onChange={(event) => setSelectedTaskId(event.target.value)}>
          {taskOptions.map((task) => <option key={task.id} value={task.id}>{task.name} · {task.duration} 分钟</option>)}
        </select>
      </Card>
      <Card className="today-card">
        <WorkoutCard task={selectedTask} reason={reason} status="进行中" compact onAction={() => undefined} actionLabel="待完成" showAction={false} />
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

function ProfilePage(props: {
  tab: ProfileTab;
  setTab: (tab: ProfileTab) => void;
  badgeTab: BadgeCategory;
  setBadgeTab: (tab: BadgeCategory) => void;
  level: ReturnType<typeof getLevel>;
  xp: number;
  profile: Profile;
  bmi: number;
  streak: number;
  badgesUnlocked: typeof badges;
  feed: FeedItem[];
  team: typeof initialTeam;
  friends: Friend[];
  feedback: Record<string, string>;
  setFeedback: (feedback: Record<string, string>) => void;
  teamNotice: string;
  onOpenFriendDialog: () => void;
  onOpenChallengeDialog: () => void;
}) {
  const { tab, setTab, badgeTab, setBadgeTab, level, xp, profile, bmi, streak, badgesUnlocked, feed, team, friends, feedback, setFeedback, teamNotice, onOpenFriendDialog, onOpenChallengeDialog } = props;

  return (
    <section className="page profile-page">
      <AppHeader title="Hi, Neil" subtitle="你的成就、好友、排行榜" />
      <PixelAvatarShowcase
        level={level}
        xp={xp}
        profile={profile}
        bmi={bmi}
        streak={streak}
        badgesUnlocked={badgesUnlocked}
        variant="profile"
      />
      <TextTabs
        items={[
          { value: "achievements", label: "成就" },
          { value: "friends", label: "好友 / 小队" },
          { value: "ranking", label: "排行榜" },
        ]}
        active={tab}
        onChange={(value) => setTab(value as ProfileTab)}
      />

      {tab === "achievements" && (
        <AchievementsPanel badgesUnlocked={badgesUnlocked} streak={streak} tab={badgeTab} setTab={setBadgeTab} />
      )}

      {tab === "friends" && (
        <FriendsPanel
          team={team}
          friends={friends}
          feed={feed}
          feedback={feedback}
          setFeedback={setFeedback}
          teamNotice={teamNotice}
          onOpenFriendDialog={onOpenFriendDialog}
          onOpenChallengeDialog={onOpenChallengeDialog}
        />
      )}

      {tab === "ranking" && (
        <RankingPanel />
      )}
    </section>
  );
}

function AchievementsPanel({ badgesUnlocked, streak, tab, setTab }: {
  badgesUnlocked: typeof badges;
  streak: number;
  tab: BadgeCategory;
  setTab: (tab: BadgeCategory) => void;
}) {
  const unlockedIds = new Set(badgesUnlocked.map((badge) => badge.id));
  const visible = badges.filter((badge) => badge.category === tab);

  return (
    <>
      <Card className="achievement-summary compact">
        <div>
          <span>已解锁徽章</span>
          <strong>{badgesUnlocked.length} / {badges.length}</strong>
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
      <FilterTabs items={badgeTabs} active={tab} onChange={(item) => setTab(item as BadgeCategory)} />
      <BadgeGrid items={visible} unlockedIds={unlockedIds} />
    </>
  );
}

function FriendsPanel(props: {
  team: typeof initialTeam;
  friends: Friend[];
  feed: FeedItem[];
  feedback: Record<string, string>;
  setFeedback: (feedback: Record<string, string>) => void;
  teamNotice: string;
  onOpenFriendDialog: () => void;
  onOpenChallengeDialog: () => void;
}) {
  const { team, friends, feed, feedback, setFeedback, teamNotice, onOpenFriendDialog, onOpenChallengeDialog } = props;

  return (
    <div className="task-list">
      <TeamProgressCard
        team={team}
        actions={(
          <div className="duo-actions">
            <SecondaryButton onClick={onOpenFriendDialog}><UserPlus size={15} /> 添加好友</SecondaryButton>
            <SecondaryButton onClick={onOpenChallengeDialog}><Plus size={15} /> 添加小队挑战</SecondaryButton>
          </div>
        )}
        notice={teamNotice}
      />

      <Card>
        <SectionTitle icon={Trophy} title="成员贡献榜" />
        <RankRows rows={teamMembers.map((member, index) => ({ left: `${index + 1}. ${member.name}`, mid: `${member.minutes} 分钟`, right: `${member.points}` }))} />
      </Card>

      <Card>
        <SectionTitle icon={Users} title="好友列表" />
        <div className="friend-list">
          {friends.map((friend) => (
            <div className="friend-row" key={friend.id}>
              <div className="avatar">{friend.avatar}</div>
              <div className="friend-copy">
                <strong>{friend.name}</strong>
                <span>{friend.note}</span>
                <small>{friend.status}</small>
              </div>
              <div className="friend-quick-actions">
                {["鼓励一下", "邀请 PK"].map((action) => (
                  <button key={action} onClick={() => setFeedback({ ...feedback, [`${friend.id}-${action}`]: action === "鼓励一下" ? "已发送鼓励" : "PK 邀请已发送" })}>
                    {feedback[`${friend.id}-${action}`] ?? action}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <ActivityList items={feed.slice(0, 3)} title="最近好友动态" />
    </div>
  );
}

function RankingPanel() {
  const podium = [friendLeaders[1], friendLeaders[0], friendLeaders[2]];
  const rest = friendLeaders.slice(3);

  return (
    <div className="task-list">
      <Card className="ranking-hero clean">
        <div className="ranking-copy">
          <p className="eyebrow">好友榜</p>
          <h2>本周冲榜中</h2>
          <span>看看谁把训练节奏跑在了最前面。</span>
        </div>
        <div className="podium-grid">
          {podium.map((player, index) => (
            <div className={index === 1 ? "podium-card champion" : player.name === "Neil" ? "podium-card current-user" : "podium-card"} key={player.name}>
              <div className="podium-badge">{index === 1 ? "1st" : index === 0 ? "2nd" : "3rd"}</div>
              <div className="podium-avatar">{player.name.slice(0, 1)}</div>
              <strong>{player.name}</strong>
              <span>{player.points}</span>
            </div>
          ))}
        </div>
      </Card>

      <LeaderboardList players={rest} currentName="Neil" />
    </div>
  );
}

function AppHeader({ title, subtitle, trailing, action }: { title: string; subtitle: string; trailing?: ReactNode; action?: ReactNode }) {
  return (
    <header className={trailing || action ? "page-header with-trailing" : "page-header"}>
      <div>
        <p className="eyebrow">FitQuest</p>
        <h1>{title}</h1>
        <span>{subtitle}</span>
      </div>
      {trailing ?? action}
    </header>
  );
}

function BottomNav({ items, active, onChange }: {
  items: Array<{ key: NavKey; label: string; icon: LucideIcon }>;
  active: NavKey;
  onChange: (key: NavKey) => void;
}) {
  return (
    <nav className="bottom-nav bottom-nav-compact" aria-label="主要导航">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button className={active === item.key ? "nav-item active" : "nav-item"} key={item.key} onClick={() => onChange(item.key)}>
            <Icon size={19} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function TextTabs({ items, active, onChange }: {
  items: Array<{ value: string; label: string }>;
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="text-tabs" role="tablist">
      {items.map((item) => (
        <button className={active === item.value ? "active" : ""} key={item.value} onClick={() => onChange(item.value)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

function FilterTabs({ items, active, onChange }: { items: readonly string[]; active: string; onChange: (item: string) => void }) {
  return <div className="filter-tabs">{items.map((item) => <button key={item} className={active === item ? "active" : ""} onClick={() => onChange(item)}>{item}</button>)}</div>;
}

function StreakPill({ streak }: { streak: number }) {
  return <div className="streak-pill"><Flame size={15} fill="currentColor" /> 已连续运动 {streak} 天</div>;
}

function StreakCalendar({ streak, completedToday }: { streak: number; completedToday: boolean }) {
  const entries = buildStreakDates(streak, completedToday);
  return (
    <div className="streak-card">
      <div className="streak-grid">
        {entries.map((entry) => (
          <div className={entry.isToday ? "streak-day today" : "streak-day"} key={entry.key}>
            <span>{entry.label}</span>
            <Flame size={18} className={entry.completed ? "lit" : "dim"} fill={entry.completed ? "currentColor" : "none"} />
          </div>
        ))}
      </div>
    </div>
  );
}

function PixelAvatarShowcase({ level, xp, profile, bmi, streak, badgesUnlocked, variant = "plan" }: {
  level: ReturnType<typeof getLevel>;
  xp: number;
  profile: Profile;
  bmi: number;
  streak: number;
  badgesUnlocked: typeof badges;
  variant?: "plan" | "profile";
}) {
  const [tip, setTip] = useState({ title: `${xp} / ${nextLevelXp(xp)} XP`, body: "点击 Neil、徽章或好友查看训练状态" });
  const [selectedBadgeId, setSelectedBadgeId] = useState<string | null>(null);
  const [selectedFriendName, setSelectedFriendName] = useState<string | null>(null);
  const [friendBubble, setFriendBubble] = useState<{ name: string; text: string } | null>(null);
  const [heroExpanded, setHeroExpanded] = useState(false);
  const unlockedIds = useMemo(() => new Set(badgesUnlocked.map((badge) => badge.id)), [badgesUnlocked]);
  const nextXp = nextLevelXp(xp);
  const xpToNext = Math.max(0, nextXp - xp);
  const ranking = friendLeaders.find((player) => player.name === "Neil")?.rank ?? 2;
  const showcaseBadges: Badge[] = showcaseBadgeIds
    .map((id) => badges.find((badge) => badge.id === id))
    .filter((badge): badge is Badge => Boolean(badge));
  const friends: LeaderboardUser[] = ["Alex", "Cindy", "Mia"]
    .map((name) => friendLeaders.find((player) => player.name === name))
    .filter((player): player is LeaderboardUser => Boolean(player));
  const selectedBadge = showcaseBadges.find((badge) => badge.id === selectedBadgeId);
  const selectedFriend = friends.find((friend) => friend.name === selectedFriendName);
  const goalsText = profile.goals.join(" / ");
  const friendGap = calculateFriendGap(friends[0], xp);
  const friendSprites = {
    Alex: alexSprite,
    Cindy: cindySprite,
    Mia: miaSprite,
  } as const;

  function handleAvatarTap() {
    const prompts = [
      `今天完成训练后可以获得 +${50} XP`,
      streak >= 7 ? "你已经满足一周挑战者条件" : `再坚持 ${Math.max(1, 7 - streak)} 天可解锁一周挑战者`,
      `距离升级还差 ${xpToNext} XP`,
    ];
    if (heroExpanded) {
      setSelectedBadgeId(null);
      setSelectedFriendName(null);
      setFriendBubble(null);
      setHeroExpanded(false);
      setTip({ title: `${xp} / ${nextLevelXp(xp)} XP`, body: "点击 Neil、徽章或好友查看训练状态" });
      return;
    }
    setSelectedBadgeId(null);
    setSelectedFriendName(null);
    setFriendBubble(null);
    setHeroExpanded(true);
    setTip({ title: "Neil", body: prompts[Math.floor(Math.random() * prompts.length)] });
  }

  function handleBadgeSelect(badgeId: string) {
    const badge = showcaseBadges.find((item) => item.id === badgeId);
    if (!badge) return;
    setSelectedFriendName(null);
    setSelectedBadgeId(badgeId);
    setHeroExpanded(false);
    setFriendBubble(null);
    setTip({ title: badge.name, body: `${badge.condition} · ${unlockedIds.has(badgeId) ? "已解锁" : "未解锁"}` });
  }

  function handleFriendSelect(name: string) {
    const friend = friends.find((item) => item.name === name);
    if (!friend) return;
    const speeches = [
      "继续冲！",
      "再来一组！",
      "今天拉满！",
      "升级冲啊！",
    ];
    setSelectedBadgeId(null);
    setSelectedFriendName(name);
    setHeroExpanded(false);
    const speech = speeches[Math.floor(Math.random() * speeches.length)];
    setFriendBubble({ name: friend.name, text: speech });
    setTip({ title: `${friend.name} ${friend.level}`, body: `本周积分 ${friend.points} · ${calculateFriendGap(friend, xp) > 0 ? `距离 ${friend.name} 还差 ${calculateFriendGap(friend, xp)} XP` : "你已追平当前等级"}` });
    window.setTimeout(() => {
      setFriendBubble((current) => current?.name === friend.name ? null : current);
    }, 2200);
  }

  return (
    <Card className={`pixel-showcase ${variant}`}>
      <div className="pixel-window">
        <div className="pixel-window-hud">
          <span className="hud-pill name">Neil</span>
          <span className="hud-pill level">Lv.{level.level} {level.title}</span>
          <span className="hud-pill streak"><Flame size={12} fill="currentColor" /> {streak} 天</span>
        </div>

        <div className="pixel-window-scene">
          <div className="pixel-scene-backdrop" />
          <div className="pixel-room-fixtures" aria-hidden="true">
            <span className="fixture window" />
            <span className="fixture sun" />
            <span className="fixture wall-rack" />
            <span className="fixture bench" />
            <span className="fixture kettlebell" />
            <span className="fixture torch" />
            <span className="fixture floor-mat" />
            <span className="fixture trophy-shelf" />
            <span className="fixture wall-stone a" />
            <span className="fixture wall-stone b" />
            <span className="fixture wall-stone c" />
            <span className="fixture wall-stone d" />
            <span className="fixture crate" />
          </div>
          <div className="pixel-room-floor" aria-hidden="true" />
          <AchievementWall items={showcaseBadges} unlockedIds={unlockedIds} onSelect={handleBadgeSelect} selectedId={selectedBadgeId} />

          <div className="pixel-hero-lane">
            <PixelAvatar sprite={neilSprite} label="Neil" scale="hero" onClick={handleAvatarTap} />
            <div className={heroExpanded ? "pixel-status-panel expanded" : "pixel-status-panel compact"}>
              {heroExpanded ? (
                <>
                  <strong>Neil · 校园冒险者</strong>
                  <span>Lv.{level.level}</span>
                  <span>BMI {bmi}</span>
                  <span>目标：{goalsText}</span>
                  <span>连续打卡 {streak} 天</span>
                  <span>距离升级还差 {xpToNext} XP</span>
                </>
              ) : (
                <>
                  <strong>Neil</strong>
                  <span>点击查看状态</span>
                </>
              )}
            </div>
          </div>

          <div className="pixel-party-zone">
            {friends.map((friend) => (
              <div className="party-slot" key={friend.name}>
                <PixelAvatar
                  sprite={friendSprites[friend.name as keyof typeof friendSprites]}
                  label={`${friend.name} ${friend.level}`}
                  scale="friend"
                  active={selectedFriendName === friend.name}
                  onClick={() => handleFriendSelect(friend.name)}
                />
                {friendBubble?.name === friend.name ? <div className="friend-speech-bubble">{friendBubble.text}</div> : null}
              </div>
            ))}
          </div>
        </div>

        <div className="pixel-window-footer">
          <div className="pixel-window-xp">
            <PixelXpBar current={xp} total={nextXp} />
          </div>
          <div className="pixel-footer-bottom">
            <div className="pixel-dialog-box">
              <strong>{selectedBadge ? selectedBadge.name : selectedFriend ? selectedFriend.name : tip.title}</strong>
              <p>{tip.body}</p>
            </div>
            <div className="footer-rank-panel">
              <span>本周排名</span>
              <strong>第 {ranking}</strong>
              <small>差 Alex {friendGap} XP</small>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function PixelAvatar({ sprite, label, scale, onClick, active = false }: {
  sprite: string;
  label: string;
  scale: "hero" | "friend";
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button className={active ? `sprite-unit ${scale} active` : `sprite-unit ${scale}`} onClick={onClick} aria-label={label}>
      {scale === "friend" ? <span className="sprite-nameplate">{label}</span> : null}
      <span className="sprite-viewport">
        <img className="sprite-character" src={sprite} alt="" aria-hidden="true" />
      </span>
    </button>
  );
}

function AchievementWall({ items, unlockedIds, onSelect, selectedId }: {
  items: Badge[];
  unlockedIds: Set<string>;
  onSelect: (badgeId: string) => void;
  selectedId: string | null;
}) {
  return (
    <div className="achievement-wall">
      {items.map((badge) => (
        <button
          key={badge.id}
          className={selectedId === badge.id ? "pixel-badge selected" : unlockedIds.has(badge.id) ? "pixel-badge unlocked" : "pixel-badge"}
          onClick={() => onSelect(badge.id)}
          aria-label={badge.name}
        >
          <span>{renderBadgeIcon(badge.id)}</span>
        </button>
      ))}
    </div>
  );
}

function PixelXpBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="pixel-xp">
      <div className="pixel-xp-head">
        <span>{current} / {total} XP</span>
        <strong>距离升级还差 {Math.max(0, total - current)} XP</strong>
      </div>
      <div className="pixel-xp-track">
        <span style={{ width: `${Math.min(100, (current / total) * 100)}%` }} />
      </div>
    </div>
  );
}

function StatCard({ level, xp, profile, bmi }: {
  level: ReturnType<typeof getLevel>;
  xp: number;
  profile: Profile;
  bmi: number;
}) {
  return (
    <Card className="stat-card">
      <div className="stat-card-head">
        <div>
          <p className="eyebrow">Neil</p>
          <h2>Lv.{level.level} {level.title}</h2>
        </div>
        <SmallChip tone="primary">校园冒险者</SmallChip>
      </div>
      <div className="xp-line">
        <span>XP {xp}</span>
        <span>下一等级 {nextLevelXp(xp)}</span>
      </div>
      <ProgressBar value={levelProgress(xp)} />
      <div className="stats-grid">
        <div><span>身高</span><strong>{profile.height} cm</strong></div>
        <div><span>体重</span><strong>{profile.weight} kg</strong></div>
        <div><span>BMI</span><strong>{bmi}</strong></div>
        <div><span>目标</span><strong>{profile.goals.join(" / ")}</strong></div>
      </div>
    </Card>
  );
}

function WorkoutCard({ task, reason, status, compact = false, onAction, actionLabel, actionDisabled = false, showAction = true }: {
  task: TrainingTask;
  reason?: string;
  status: string;
  compact?: boolean;
  onAction: () => void;
  actionLabel: string;
  actionDisabled?: boolean;
  showAction?: boolean;
}) {
  return (
    <Card className={compact ? "workout-card compact" : "workout-card"}>
      <div className="workout-meta">
        <span>{task.category}</span>
        <span>{task.difficulty}</span>
        <span>{task.duration} 分钟</span>
      </div>
      <div className="workout-copy">
        <h3>{task.name}</h3>
        <p>{task.description}</p>
      </div>
      {reason && <div className="reason-inline">{reason}</div>}
      <div className="workout-footer">
        <div className="reward-line">
          <strong>{rewardText(task)}</strong>
          <SmallChip tone={status === "已完成" ? "primary" : "muted"}>{status}</SmallChip>
        </div>
        {showAction ? <PrimaryButton small inline disabled={actionDisabled} onClick={onAction}>{actionLabel}</PrimaryButton> : null}
      </div>
    </Card>
  );
}

function WeeklyPlanList({ plan, week, onRegenerate }: {
  plan: GeneratedPlan;
  week: GeneratedPlan["week"];
  onRegenerate: () => void;
}) {
  return (
    <Card className="weekly-plan-list">
      <SectionTitle icon={BadgeCheck} title="AI 推荐一周计划" action={<button className="text-button" onClick={onRegenerate}><RefreshCw size={14} /> 重新生成</button>} />
      <div className="plan-copy plan-copy-minimal">
        <strong>{plan.goalSummary}</strong>
        <span>{plan.weeklyStatement} · {plan.weeklyFocus}</span>
      </div>
      <div className="schedule-list">
        {week.map((group) => (
          <div className="schedule-day" key={group.day}>
            <strong>{group.day}</strong>
            <div className="schedule-items">
              {group.entries.map((entry) => <WeekEntryRow entry={entry} key={entry.id} />)}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function WeekEntryRow({ entry }: { entry: WeekEntry }) {
  if (entry.kind === "recovery") {
    return (
      <div className="schedule-item recovery">
        <span className="schedule-title">{entry.title}</span>
        <small>自由活动</small>
      </div>
    );
  }

  return (
    <div className="schedule-item">
      <div>
        <span className="schedule-title">{entry.title}</span>
        <small>{entry.duration} 分钟</small>
      </div>
      <SmallChip tone={entry.status === "已完成" ? "primary" : "muted"}>{entry.status}</SmallChip>
    </div>
  );
}

function TeamProgressCard({ team, actions, notice }: {
  team: typeof initialTeam;
  actions?: ReactNode;
  notice?: string;
}) {
  return (
    <Card className="team-progress-card">
      <div className="team-header">
        <div>
          <h3>{team.name}</h3>
          <p>{team.challenge}</p>
        </div>
        <SmallChip tone="muted">第 {team.rank} 名</SmallChip>
      </div>
      <ProgressBar value={progress(team.progressValue, team.targetValue)} tone="orange" />
      <div className="team-meta">
        <span>{team.targetLabel}</span>
        <strong>{team.progressValue} / {team.targetValue} {team.unitLabel}</strong>
      </div>
      {actions}
      {notice ? <p className="notice">{notice}</p> : null}
    </Card>
  );
}

function ActivityList({ items, title = "好友动态" }: { items: FeedItem[]; title?: string }) {
  return (
    <Card className="activity-card">
      <SectionTitle icon={MessageCircle} title={title} />
      <div className="activity-list">
        {items.map((item) => (
          <div className="activity-row" key={item.id}>
            <div className="mini-avatar">{item.avatar}</div>
            <div className="activity-copy">
              <strong>{item.name}</strong>
              <p>{item.activity}</p>
            </div>
            <span>{item.reward}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function BadgeGrid({ items, unlockedIds }: { items: typeof badges; unlockedIds: Set<string> }) {
  return (
    <div className="badge-grid refined">
      {items.map((badge) => {
        const isUnlocked = unlockedIds.has(badge.id);
        return (
          <Card className={isUnlocked ? "badge-card unlocked compact" : "badge-card compact locked"} key={badge.id}>
            <div className="badge-icon">{badge.icon}</div>
            <div className="badge-copy">
              <strong>{badge.name}</strong>
              <p>{badge.condition}</p>
            </div>
            <div className="badge-meta">
              <SmallChip tone={isUnlocked ? "primary" : "muted"}>{isUnlocked ? "已解锁" : "未解锁"}</SmallChip>
              <span>{badge.rarity}</span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function LeaderboardList({ players, currentName }: { players: typeof friendLeaders; currentName: string }) {
  return (
    <Card className="ranking-list-card">
      {players.map((player) => (
        <div className={player.name === currentName ? "ranking-row current-user" : "ranking-row"} key={player.rank}>
          <span>{player.rank}</span>
          <div className="ranking-user">
            <div className="mini-avatar">{player.name.slice(0, 1)}</div>
            <div>
              <strong>{player.name}</strong>
              <small>{player.level} · {player.workouts} 次训练</small>
            </div>
          </div>
          <b>{player.points}</b>
        </div>
      ))}
    </Card>
  );
}

function RankRows({ rows }: { rows: Array<{ left: string; mid: string; right: string }> }) {
  return <div className="rank-list">{rows.map((row) => <div className="rank-row" key={row.left}><strong>{row.left}</strong><span>{row.mid}</span><b>{row.right}</b></div>)}</div>;
}

function RewardModal({ reward, onAchievements, onContinue }: { reward: RewardPayload; onAchievements: () => void; onContinue: () => void }) {
  return (
    <div className="modal-backdrop">
      <div className="reward-modal refined">
        <div className="reward-burst"><Flame size={30} /></div>
        <h2>任务完成！</h2>
        <p>你完成了「{reward.task.name}」</p>
        <div className="reward-grid">
          <strong>+{reward.xp} XP</strong>
          <strong>连续打卡 +1</strong>
        </div>
        <p className="micro-note">{reward.badgeHint}</p>
        <div className="modal-actions">
          <SecondaryButton onClick={onAchievements}>查看成就</SecondaryButton>
          <PrimaryButton onClick={onContinue}>继续运动</PrimaryButton>
        </div>
      </div>
    </div>
  );
}

function SheetModal({ title, subtitle, children, footer, onClose }: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="modal-backdrop">
      <div className="sheet-modal">
        <div className="sheet-head">
          <div>
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
          <button className="icon-action" onClick={onClose} aria-label="关闭"><ArrowLeft size={18} /></button>
        </div>
        <div className="sheet-body">{children}</div>
        <div className="sheet-footer">{footer}</div>
      </div>
    </div>
  );
}

function SectionTitle({ icon: Icon, title, action }: { icon: LucideIcon; title: string; action?: ReactNode }) {
  return <div className="section-title"><div><Icon size={18} /><strong>{title}</strong></div>{action}</div>;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function Button({ children, onClick, variant = "solid", className = "", disabled = false }: { children: ReactNode; onClick: () => void; variant?: "solid" | "ghost"; className?: string; disabled?: boolean }) {
  return <button className={`button ${variant} ${className}`} disabled={disabled} onClick={disabled ? undefined : onClick}>{children}</button>;
}

function PrimaryButton({ children, onClick, disabled = false, small = false, inline = false }: { children: ReactNode; onClick: () => void; disabled?: boolean; small?: boolean; inline?: boolean }) {
  return <Button onClick={onClick} disabled={disabled} className={`${small ? "button-small" : ""} ${inline ? "button-inline" : ""}`}>{children}</Button>;
}

function SecondaryButton({ children, onClick, disabled = false }: { children: ReactNode; onClick: () => void; disabled?: boolean }) {
  return <Button variant="ghost" onClick={onClick} disabled={disabled} className="button-inline button-small">{children}</Button>;
}

function Tag({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "teal" | "orange" | "green" }) {
  return <span className={`tag ${tone}`}>{children}</span>;
}

function SmallChip({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "primary" | "reward" }) {
  return <span className={`small-chip ${tone}`}>{children}</span>;
}

function ProgressBar({ value, tone = "teal" }: { value: number; tone?: "teal" | "orange" }) {
  return <div className={`progress ${tone}`}><span style={{ width: `${value}%` }} /></div>;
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

function buildTodayEntries(plan: GeneratedPlan, extraTodayTasks: TrainingTask[], completedIds: Set<string>) {
  const entries = [{
    task: plan.today.task,
    reason: plan.today.reason,
    status: completedIds.has(plan.today.task.id) ? "已完成" : plan.today.status,
  }];

  extraTodayTasks.forEach((task) => {
    if (!entries.some((entry) => entry.task.id === task.id)) {
      entries.push({
        task,
        reason: `加入今日训练，适合补足今日的运动节奏。`,
        status: completedIds.has(task.id) ? "已完成" : "未完成",
      });
    }
  });

  return entries;
}

function buildVisibleWeek(plan: GeneratedPlan, extraTodayTasks: TrainingTask[], completedIds: Set<string>) {
  const week = plan.week.map((day) => ({
    ...day,
    entries: day.entries.map((entry) => entry.task ? { ...entry, status: completedIds.has(entry.task.id) ? "已完成" : entry.status } : entry),
  }));

  const todayDay = week.find((day) => day.day === plan.today.day);
  if (todayDay) {
    extraTodayTasks.forEach((task) => {
      if (!todayDay.entries.some((entry) => entry.task?.id === task.id)) {
        todayDay.entries.push({
          id: `${todayDay.day}-${task.id}-manual`,
          kind: "task",
          title: task.name,
          description: `${task.description} 已加入今日训练安排。`,
          duration: task.duration,
          status: completedIds.has(task.id) ? "已完成" : "未完成",
          task,
        });
      }
    });
  }

  return week;
}

function updatePlanStatus(value: GeneratedPlan | null, taskId: string) {
  if (!value) return value;
  const days = value.days.map((day) => day.task.id === taskId ? { ...day, status: "已完成" as const } : day);
  const week = value.week.map((day) => ({
    ...day,
    entries: day.entries.map((entry) => entry.task?.id === taskId ? { ...entry, status: "已完成" as const } : entry),
  }));

  return {
    ...value,
    days,
    week,
    today: days.find((day) => day.id === value.today.id) ?? value.today,
  };
}

function challengeProgressIncrement(challengeId: string, task: TrainingTask, actualDuration: number) {
  if (challengeId === "week-burn") return actualDuration;
  if (challengeId === "dorm-strength") return task.category === "力量训练" ? 1 : 0;
  if (challengeId === "campus-stamina") return task.difficulty === "轻松" ? 0 : 1;
  if (challengeId === "health-habit") return 1;
  return 1;
}

function buildStreakDates(streak: number, completedToday: boolean) {
  const today = new Date();
  const previousCompleted = Math.min(6, Math.max(0, streak - (completedToday ? 1 : 0)));

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    const isToday = index === 6;
    const completed = isToday ? completedToday : index >= 6 - previousCompleted;
    return {
      key: date.toISOString(),
      label: isToday ? "今" : String(date.getDate()),
      completed,
      isToday,
    };
  });
}

function calculateFriendGap(friend: (typeof friendLeaders)[number] | undefined, xp: number) {
  if (!friend) return 0;
  const levelNumber = Number(friend.level.replace("Lv.", ""));
  const levelRef = levels.find((item) => item.level === levelNumber);
  return Math.max(0, (levelRef?.minXp ?? xp) - xp);
}

function renderBadgeIcon(badgeId: string) {
  const Icon = showcaseBadgeIcons[badgeId] ?? Star;
  return <Icon size={12} strokeWidth={2.1} />;
}

export { App };
