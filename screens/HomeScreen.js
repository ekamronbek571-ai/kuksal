import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  StatusBar, SafeAreaView, Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { STRINGS } from '../constants/strings';
import { getTodayQuote } from '../utils/quotes';
import { getHabits, toggleCompletion, getCompletions, deleteHabit } from '../utils/storage';

const UZ_DAYS = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Juma', 'Shan'];
const UZ_MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];

function formatDate() {
  const d = new Date();
  return `${UZ_DAYS[d.getDay()]}, ${d.getDate()} ${UZ_MONTHS[d.getMonth()]}`;
}

function isHabitForToday(habit) {
  const dayOfWeek = new Date().getDay();
  return habit.days.includes(dayOfWeek);
}

export default function HomeScreen({ navigation }) {
  const [habits, setHabits] = useState([]);
  const [completions, setCompletions] = useState({});
  const quote = getTodayQuote();

  const loadData = async () => {
    const h = await getHabits();
    const c = await getCompletions();
    setHabits(h);
    setCompletions(c);
  };

  useFocusEffect(useCallback(() => { loadData(); }, []));

  const today = new Date().toISOString().split('T')[0];
  const todayHabits = habits.filter(isHabitForToday);
  const allDone = todayHabits.length > 0 && todayHabits.every(h => completions[`${h.id}_${today}`]);

  const handleToggle = async (habit) => {
    await toggleCompletion(habit.id);
    loadData();
  };

  const handleDelete = (habit) => {
    Alert.alert(
      'O\'chirish',
      `"${habit.name}" odatini o'chirmoqchimisiz?`,
      [
        { text: 'Bekor', style: 'cancel' },
        { text: 'O\'chirish', style: 'destructive', onPress: async () => {
          await deleteHabit(habit.id);
          loadData();
        }},
      ]
    );
  };

  const renderHabit = ({ item }) => {
    const done = !!completions[`${item.id}_${today}`];
    return (
      <TouchableOpacity
        style={[styles.habitCard, done && styles.habitCardDone]}
        onPress={() => handleToggle(item)}
        onLongPress={() => handleDelete(item)}
        activeOpacity={0.8}
      >
        <View style={styles.habitLeft}>
          <View style={[styles.checkbox, done && styles.checkboxDone]}>
            {done && <Ionicons name="checkmark" size={16} color={COLORS.white} />}
          </View>
          <Text style={styles.habitEmoji}>{item.emoji}</Text>
          <View>
            <Text style={[styles.habitName, done && styles.habitNameDone]}>{item.name}</Text>
            <Text style={styles.habitStreak}>🔥 {item.streak} {STRINGS.streak}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.dark} />

      {/* Header */}
      <LinearGradient colors={[COLORS.dark, COLORS.darkCard]} style={styles.header}>
        <View>
          <Text style={styles.greeting}>{STRINGS.greeting}</Text>
          <Text style={styles.date}>{formatDate()}</Text>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddHabit')}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.secondary]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.addBtnGrad}
          >
            <Ionicons name="add" size={24} color={COLORS.white} />
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>

      {/* Quote */}
      <LinearGradient
        colors={[COLORS.primary + '33', COLORS.secondary + '22']}
        style={styles.quoteCard}
      >
        <Text style={styles.quoteText}>💬 {quote.text}</Text>
        <Text style={styles.quoteAuthor}>— {quote.author}</Text>
      </LinearGradient>

      {/* All done banner */}
      {allDone && (
        <View style={styles.allDoneBanner}>
          <Text style={styles.allDoneText}>{STRINGS.allDone}</Text>
        </View>
      )}

      {/* Habits */}
      <Text style={styles.sectionTitle}>{STRINGS.todayHabits}</Text>

      {todayHabits.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🌱</Text>
          <Text style={styles.emptyText}>{STRINGS.noHabits}</Text>
          <Text style={styles.emptySubtext}>{STRINGS.addFirstHabit}</Text>
        </View>
      ) : (
        <FlatList
          data={todayHabits}
          renderItem={renderHabit}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FF' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24,
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
  },
  greeting: { color: COLORS.white, fontSize: 22, fontWeight: '800' },
  date: { color: COLORS.gray, fontSize: 14, marginTop: 2 },
  addBtnGrad: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  addBtn: { shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 6 },

  quoteCard: {
    margin: 16, borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: COLORS.primary + '40',
  },
  quoteText: { color: COLORS.textDark, fontSize: 14, fontWeight: '600', lineHeight: 22 },
  quoteAuthor: { color: COLORS.textLight, fontSize: 12, marginTop: 6, fontStyle: 'italic' },

  allDoneBanner: {
    backgroundColor: COLORS.accent + '22', marginHorizontal: 16,
    borderRadius: 12, padding: 12, borderWidth: 1, borderColor: COLORS.accent + '55',
  },
  allDoneText: { color: COLORS.accent, fontSize: 14, fontWeight: '700', textAlign: 'center' },

  sectionTitle: { color: COLORS.textDark, fontSize: 18, fontWeight: '800', marginHorizontal: 20, marginTop: 16, marginBottom: 8 },

  list: { paddingHorizontal: 16, paddingBottom: 100 },
  habitCard: {
    backgroundColor: COLORS.white, borderRadius: 16, padding: 16,
    marginBottom: 10, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 6, elevation: 3,
  },
  habitCardDone: { backgroundColor: COLORS.primary + '15', borderWidth: 1, borderColor: COLORS.primary + '40' },
  habitLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  checkbox: {
    width: 26, height: 26, borderRadius: 13,
    borderWidth: 2, borderColor: COLORS.gray,
    alignItems: 'center', justifyContent: 'center',
  },
  checkboxDone: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  habitEmoji: { fontSize: 26 },
  habitName: { color: COLORS.textDark, fontSize: 15, fontWeight: '700' },
  habitNameDone: { color: COLORS.textLight, textDecorationLine: 'line-through' },
  habitStreak: { color: COLORS.textLight, fontSize: 12, marginTop: 2 },

  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 60 },
  emptyEmoji: { fontSize: 64, marginBottom: 16 },
  emptyText: { color: COLORS.textDark, fontSize: 18, fontWeight: '700' },
  emptySubtext: { color: COLORS.textLight, fontSize: 14, marginTop: 6 },
});
