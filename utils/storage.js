import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  HABITS: 'yuksal_habits',
  GOALS: 'yuksal_goals',
  ONBOARDING: 'yuksal_onboarding_done',
  COMPLETIONS: 'yuksal_completions',
};

// ─── HABITS ─────────────────────────────────────────────
export const getHabits = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.HABITS);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
};

export const saveHabits = async (habits) => {
  try {
    await AsyncStorage.setItem(KEYS.HABITS, JSON.stringify(habits));
  } catch (e) { console.error(e); }
};

export const addHabit = async (habit) => {
  const habits = await getHabits();
  const newHabit = {
    id: Date.now().toString(),
    name: habit.name,
    emoji: habit.emoji || '⭐',
    days: habit.days || [0, 1, 2, 3, 4, 5, 6],
    reminderTime: habit.reminderTime || null,
    streak: 0,
    createdAt: new Date().toISOString(),
  };
  habits.push(newHabit);
  await saveHabits(habits);
  return newHabit;
};

export const deleteHabit = async (id) => {
  const habits = await getHabits();
  await saveHabits(habits.filter(h => h.id !== id));
};

// ─── COMPLETIONS ────────────────────────────────────────
export const getCompletions = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.COMPLETIONS);
    return data ? JSON.parse(data) : {};
  } catch { return {}; }
};

export const toggleCompletion = async (habitId) => {
  const today = new Date().toISOString().split('T')[0];
  const completions = await getCompletions();
  const key = `${habitId}_${today}`;
  completions[key] = !completions[key];
  await AsyncStorage.setItem(KEYS.COMPLETIONS, JSON.stringify(completions));

  // Update streak
  await updateStreak(habitId, completions[key]);
  return completions[key];
};

export const isCompletedToday = async (habitId) => {
  const today = new Date().toISOString().split('T')[0];
  const completions = await getCompletions();
  return !!completions[`${habitId}_${today}`];
};

export const updateStreak = async (habitId, completed) => {
  const habits = await getHabits();
  const idx = habits.findIndex(h => h.id === habitId);
  if (idx === -1) return;
  if (completed) {
    habits[idx].streak = (habits[idx].streak || 0) + 1;
  } else {
    habits[idx].streak = Math.max(0, (habits[idx].streak || 0) - 1);
  }
  await saveHabits(habits);
};

// ─── GOALS ──────────────────────────────────────────────
export const getGoals = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.GOALS);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
};

export const saveGoals = async (goals) => {
  try {
    await AsyncStorage.setItem(KEYS.GOALS, JSON.stringify(goals));
  } catch (e) { console.error(e); }
};

export const addGoal = async (goal) => {
  const goals = await getGoals();
  const newGoal = {
    id: Date.now().toString(),
    name: goal.name,
    category: goal.category || 'Shaxsiy',
    deadline: goal.deadline || null,
    progress: 0,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  goals.push(newGoal);
  await saveGoals(goals);
  return newGoal;
};

export const updateGoalProgress = async (id, progress) => {
  const goals = await getGoals();
  const idx = goals.findIndex(g => g.id === id);
  if (idx === -1) return;
  goals[idx].progress = progress;
  goals[idx].completed = progress >= 100;
  await saveGoals(goals);
};

export const deleteGoal = async (id) => {
  const goals = await getGoals();
  await saveGoals(goals.filter(g => g.id !== id));
};

// ─── ONBOARDING ─────────────────────────────────────────
export const isOnboardingDone = async () => {
  try {
    const val = await AsyncStorage.getItem(KEYS.ONBOARDING);
    return val === 'true';
  } catch { return false; }
};

export const setOnboardingDone = async () => {
  await AsyncStorage.setItem(KEYS.ONBOARDING, 'true');
};
