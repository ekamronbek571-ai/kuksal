import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  SafeAreaView, TextInput, Modal, Alert, ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { STRINGS } from '../constants/strings';
import { getGoals, addGoal, updateGoalProgress, deleteGoal } from '../utils/storage';

const CATEGORY_COLORS = {
  'Shaxsiy': COLORS.primary,
  'Ish': COLORS.secondary,
  "Sog'liq": COLORS.accent,
  'Moliya': COLORS.warning,
  "Ta'lim": '#9C27B0',
};

export default function GoalsScreen() {
  const [goals, setGoals] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [newProgress, setNewProgress] = useState('');
  const [newGoalName, setNewGoalName] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState('Shaxsiy');
  const [tab, setTab] = useState('active');

  const loadGoals = async () => {
    const g = await getGoals();
    setGoals(g);
  };

  useFocusEffect(useCallback(() => { loadGoals(); }, []));

  const handleAddGoal = async () => {
    if (!newGoalName.trim()) {
      Alert.alert('Xato', 'Maqsad nomini kiriting!');
      return;
    }
    await addGoal({ name: newGoalName.trim(), category: newGoalCategory });
    setNewGoalName('');
    setShowModal(false);
    loadGoals();
  };

  const handleUpdateProgress = async () => {
    const val = parseInt(newProgress);
    if (isNaN(val) || val < 0 || val > 100) {
      Alert.alert('Xato', '0 dan 100 gacha son kiriting!');
      return;
    }
    await updateGoalProgress(selectedGoal.id, val);
    setShowProgressModal(false);
    setSelectedGoal(null);
    setNewProgress('');
    loadGoals();
  };

  const handleDelete = (goal) => {
    Alert.alert(
      "O'chirish",
      `"${goal.name}" maqsadini o'chirmoqchimisiz?`,
      [
        { text: 'Bekor', style: 'cancel' },
        { text: "O'chirish", style: 'destructive', onPress: async () => {
          await deleteGoal(goal.id);
          loadGoals();
        }},
      ]
    );
  };

  const filteredGoals = goals.filter(g =>
    tab === 'active' ? !g.completed : g.completed
  );

  const renderGoal = ({ item }) => {
    const catColor = CATEGORY_COLORS[item.category] || COLORS.primary;
    return (
      <View style={styles.goalCard}>
        <View style={styles.goalHeader}>
          <View style={[styles.catBadge, { backgroundColor: catColor + '22' }]}>
            <Text style={[styles.catText, { color: catColor }]}>{item.category}</Text>
          </View>
          <TouchableOpacity onPress={() => handleDelete(item)}>
            <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
          </TouchableOpacity>
        </View>
        <Text style={styles.goalName}>{item.name}</Text>

        {/* Progress bar */}
        <View style={styles.progressRow}>
          <View style={styles.progressBarBg}>
            <LinearGradient
              colors={[catColor, catColor + 'AA']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={[styles.progressBarFill, { width: `${item.progress}%` }]}
            />
          </View>
          <Text style={[styles.progressText, { color: catColor }]}>{item.progress}%</Text>
        </View>

        {!item.completed && (
          <TouchableOpacity
            style={styles.updateBtn}
            onPress={() => { setSelectedGoal(item); setNewProgress(item.progress.toString()); setShowProgressModal(true); }}
          >
            <Text style={styles.updateBtnText}>📊 Foizni yangilash</Text>
          </TouchableOpacity>
        )}
        {item.completed && (
          <View style={styles.completedBadge}>
            <Text style={styles.completedText}>✅ Bajarildi!</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={[COLORS.dark, COLORS.darkCard]} style={styles.header}>
        <Text style={styles.headerTitle}>{STRINGS.myGoals}</Text>
        <TouchableOpacity onPress={() => setShowModal(true)}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.secondary]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.addBtn}
          >
            <Ionicons name="add" size={22} color={COLORS.white} />
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabs}>
        {['active', 'done'].map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, tab === t && styles.tabActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t === 'active' ? `🎯 ${STRINGS.active}` : `✅ ${STRINGS.done}`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredGoals.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🎯</Text>
          <Text style={styles.emptyText}>{STRINGS.noGoals}</Text>
          <Text style={styles.emptySubtext}>{STRINGS.addFirstGoal}</Text>
        </View>
      ) : (
        <FlatList
          data={filteredGoals}
          renderItem={renderGoal}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Add Goal Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{STRINGS.addGoal}</Text>
            <TextInput
              style={styles.input}
              placeholder={STRINGS.goalNamePlaceholder}
              placeholderTextColor={COLORS.gray}
              value={newGoalName}
              onChangeText={setNewGoalName}
            />
            <Text style={styles.label}>{STRINGS.category}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {STRINGS.categories.map(cat => (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.catBtn, newGoalCategory === cat && styles.catBtnActive]}
                    onPress={() => setNewGoalCategory(cat)}
                  >
                    <Text style={[styles.catBtnText, newGoalCategory === cat && styles.catBtnTextActive]}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowModal(false)}>
                <Text style={styles.cancelBtnText}>{STRINGS.cancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleAddGoal} activeOpacity={0.85}>
                <LinearGradient
                  colors={[COLORS.primary, COLORS.secondary]}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                  style={styles.saveBtn}
                >
                  <Text style={styles.saveBtnText}>{STRINGS.save}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Progress Modal */}
      <Modal visible={showProgressModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{STRINGS.updateProgress}</Text>
            <Text style={styles.goalNameInModal}>{selectedGoal?.name}</Text>
            <TextInput
              style={[styles.input, styles.progressInput]}
              keyboardType="numeric"
              value={newProgress}
              onChangeText={setNewProgress}
              placeholder="0-100"
              placeholderTextColor={COLORS.gray}
            />
            <Text style={styles.progressHint}>Foiz kiriting (0-100)</Text>
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowProgressModal(false)}>
                <Text style={styles.cancelBtnText}>{STRINGS.cancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleUpdateProgress} activeOpacity={0.85}>
                <LinearGradient
                  colors={[COLORS.accent, '#00A87A']}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                  style={styles.saveBtn}
                >
                  <Text style={styles.saveBtnText}>Yangilash</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FF' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 18,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
  },
  headerTitle: { color: COLORS.white, fontSize: 22, fontWeight: '800' },
  addBtn: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  tabs: { flexDirection: 'row', margin: 16, backgroundColor: COLORS.white, borderRadius: 14, padding: 4 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { color: COLORS.textLight, fontWeight: '700', fontSize: 14 },
  tabTextActive: { color: COLORS.white },
  list: { paddingHorizontal: 16, paddingBottom: 100 },
  goalCard: {
    backgroundColor: COLORS.white, borderRadius: 18, padding: 18, marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 6, elevation: 3,
  },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  catBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  catText: { fontSize: 12, fontWeight: '700' },
  goalName: { color: COLORS.textDark, fontSize: 17, fontWeight: '800', marginBottom: 12 },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  progressBarBg: {
    flex: 1, height: 10, backgroundColor: COLORS.lightGray, borderRadius: 5, overflow: 'hidden',
  },
  progressBarFill: { height: '100%', borderRadius: 5 },
  progressText: { fontSize: 14, fontWeight: '800', minWidth: 36 },
  updateBtn: {
    marginTop: 12, paddingVertical: 10, borderRadius: 12,
    backgroundColor: COLORS.primary + '15', alignItems: 'center',
  },
  updateBtnText: { color: COLORS.primary, fontSize: 14, fontWeight: '700' },
  completedBadge: {
    marginTop: 10, paddingVertical: 8, borderRadius: 10,
    backgroundColor: COLORS.accent + '20', alignItems: 'center',
  },
  completedText: { color: COLORS.accent, fontWeight: '800', fontSize: 14 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyEmoji: { fontSize: 60, marginBottom: 12 },
  emptyText: { color: COLORS.textDark, fontSize: 18, fontWeight: '700' },
  emptySubtext: { color: COLORS.textLight, fontSize: 14, marginTop: 6 },
  // Modal
  modalOverlay: { flex: 1, backgroundColor: '#00000060', justifyContent: 'flex-end' },
  modalContent: {
    backgroundColor: COLORS.white, borderTopLeftRadius: 28, borderTopRightRadius: 28,
    padding: 24, paddingBottom: 40,
  },
  modalTitle: { color: COLORS.textDark, fontSize: 20, fontWeight: '800', marginBottom: 16 },
  label: { color: COLORS.textDark, fontSize: 14, fontWeight: '700', marginBottom: 8 },
  input: {
    backgroundColor: COLORS.lightGray, borderRadius: 14, padding: 14,
    fontSize: 16, color: COLORS.textDark, marginBottom: 12,
  },
  goalNameInModal: { color: COLORS.textLight, fontSize: 14, marginBottom: 12 },
  progressInput: { fontSize: 32, textAlign: 'center', fontWeight: '800', color: COLORS.primary },
  progressHint: { color: COLORS.textLight, fontSize: 13, textAlign: 'center', marginBottom: 16 },
  catBtn: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: COLORS.lightGray, borderWidth: 2, borderColor: 'transparent',
  },
  catBtnActive: { backgroundColor: COLORS.primary + '15', borderColor: COLORS.primary },
  catBtnText: { color: COLORS.textLight, fontWeight: '700', fontSize: 13 },
  catBtnTextActive: { color: COLORS.primary },
  modalBtns: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 4 },
  cancelBtn: {
    paddingHorizontal: 20, paddingVertical: 14, borderRadius: 50,
    backgroundColor: COLORS.lightGray,
  },
  cancelBtnText: { color: COLORS.textLight, fontWeight: '700', fontSize: 15 },
  saveBtn: { paddingHorizontal: 24, paddingVertical: 14, borderRadius: 50 },
  saveBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 15 },
});
