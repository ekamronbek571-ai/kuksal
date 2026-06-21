import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const requestPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

export const scheduleHabitReminder = async (habit) => {
  if (!habit.reminderTime) return;

  const [hours, minutes] = habit.reminderTime.split(':').map(Number);

  // Cancel existing
  await cancelHabitReminder(habit.id);

  await Notifications.scheduleNotificationAsync({
    identifier: `habit_${habit.id}`,
    content: {
      title: 'YukSal eslatmasi ⏰',
      body: `Vaqti keldi: ${habit.emoji} ${habit.name}`,
      sound: true,
    },
    trigger: {
      hour: hours,
      minute: minutes,
      repeats: true,
    },
  });
};

export const cancelHabitReminder = async (habitId) => {
  try {
    await Notifications.cancelScheduledNotificationAsync(`habit_${habitId}`);
  } catch {}
};
