import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, SafeAreaView, Platform, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { COLORS } from '../constants/colors';
import { STRINGS } from '../constants/strings';
import { addHabit } from '../utils/storage';
import { scheduleHabitReminder, requestPermissions } from '../utils/notifications';

const EMOJIS = ['⭐', '🏃', '📚', '💧', '🧘', '💪', '🎯', '✍️', '🎵', '🍎',
  '😴', '🙏', '💊', '🧹', '💰', '🌿', '🐾', '🎨', '🧠', '❤️'];

export default function AddHabitScreen({ navigation }) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('⭐');
  const [selectedDays, setSelectedDays] = useState([0, 1, 2, 3, 4, 5, 6]);
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);

  const toggleDay = (day) => {
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Xato', 'Odat nomini kiriting!');
      return;
    }
    if (selectedDays.length === 0) {
      Alert.alert('Xato', 'Kamida bitta kun tanlang!');
      return;
    }

    const timeStr = reminderEnabled
      ? `${reminderTime.getHours().toString().padStart(2,'0')}:${reminderTime.getMinutes().toString().padStart(2,'0')}`
      : null;

    const habit = await addHabit({
      name: name.trim(),
      emoji,
      days: selectedDays,
      reminderTime: timeStr,
    });

    if (reminderEnabled && timeStr) {
      const granted = await requestPermissions();
      if (granted) await scheduleHabitReminder({ ...habit, reminderTime: timeStr });
    }

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={[COLORS.dark, COLORS.darkCard]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{STRINGS.addHabit}</Text>
        <View style={{ width: 24 }} />
      </LinearGradient>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Name */}
        <Text style={styles.label}>{STRINGS.habitName}</Text>
        <TextInput
          style={styles.input}
          placeholder={STRINGS.habitNamePlaceholder}
          placeholderTextColor={COLORS.gray}
          value={name}
          onChangeText={setName}
        />

        {/* Emoji */}
        <Text style={styles.label}>{STRINGS.chooseEmoji}</Text>
        <View style={styles.emojiGrid}>
          {EMOJIS.map(e => (
            <TouchableOpacity
              key={e}
              style={[styles.emojiBtn, e === emoji && styles.emojiBtnActive]}
              onPress={() => setEmoji(e)}
            >
              <Text style={styles.emojiText}>{e}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Days */}
        <Text style={styles.label}>{STRINGS.chooseDays}</Text>
        <View style={styles.daysRow}>
          {STRINGS.days.map((day, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.dayBtn, selectedDays.includes(i) && styles.dayBtnActive]}
              onPress={() => toggleDay(i)}
            >
              <Text style={[styles.dayText, selectedDays.includes(i) && styles.dayTextActive]}>
                {day}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Reminder */}
        <View style={styles.reminderRow}>
          <View>
            <Text style={styles.label}>{STRINGS.reminderTime}</Text>
            {reminderEnabled && (
              <Text style={styles.timeText}>
                {reminderTime.getHours().toString().padStart(2,'0')}:
                {reminderTime.getMinutes().toString().padStart(2,'0')}
              </Text>
            )}
          </View>
          <TouchableOpacity
            style={[styles.toggle, reminderEnabled && styles.toggleOn]}
            onPress={() => {
              setReminderEnabled(!reminderEnabled);
              if (!reminderEnabled) setShowTimePicker(true);
            }}
          >
            <View style={[styles.toggleKnob, reminderEnabled && styles.toggleKnobOn]} />
          </TouchableOpacity>
        </View>

        {showTimePicker && (
          <DateTimePicker
            value={reminderTime}
            mode="time"
            is24Hour
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(_, date) => {
              setShowTimePicker(Platform.OS === 'ios');
              if (date) setReminderTime(date);
            }}
          />
        )}

        {/* Save */}
        <TouchableOpacity onPress={handleSave} style={styles.saveBtn} activeOpacity={0.85}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.secondary]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.saveBtnGrad}
          >
            <Text style={styles.saveBtnText}>{STRINGS.save}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FF' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
  },
  headerTitle: { color: COLORS.white, fontSize: 18, fontWeight: '800' },
  body: { flex: 1, padding: 20 },
  label: { color: COLORS.textDark, fontSize: 15, fontWeight: '700', marginTop: 20, marginBottom: 10 },
  input: {
    backgroundColor: COLORS.white, borderRadius: 14, padding: 16,
    fontSize: 16, color: COLORS.textDark,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  emojiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  emojiBtn: {
    width: 48, height: 48, borderRadius: 12, backgroundColor: COLORS.white,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: 'transparent',
  },
  emojiBtnActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '15' },
  emojiText: { fontSize: 24 },
  daysRow: { flexDirection: 'row', gap: 6 },
  dayBtn: {
    flex: 1, paddingVertical: 10, borderRadius: 10,
    backgroundColor: COLORS.white, alignItems: 'center',
    borderWidth: 2, borderColor: 'transparent',
  },
  dayBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  dayText: { fontSize: 11, fontWeight: '700', color: COLORS.textLight },
  dayTextActive: { color: COLORS.white },
  reminderRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginTop: 20,
  },
  timeText: { color: COLORS.primary, fontSize: 20, fontWeight: '800', marginTop: 2 },
  toggle: {
    width: 52, height: 30, borderRadius: 15, backgroundColor: COLORS.lightGray,
    justifyContent: 'center', paddingHorizontal: 3,
  },
  toggleOn: { backgroundColor: COLORS.primary },
  toggleKnob: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: COLORS.white, alignSelf: 'flex-start',
  },
  toggleKnobOn: { alignSelf: 'flex-end' },
  saveBtn: { marginTop: 32, marginBottom: 40 },
  saveBtnGrad: { borderRadius: 50, paddingVertical: 18, alignItems: 'center' },
  saveBtnText: { color: COLORS.white, fontSize: 17, fontWeight: '800' },
});
