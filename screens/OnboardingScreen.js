import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  FlatList, Dimensions, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';
import { STRINGS } from '../constants/strings';
import { setOnboardingDone } from '../utils/storage';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen({ onDone }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatRef = useRef(null);

  const goNext = async () => {
    if (currentIndex < STRINGS.onboarding.length - 1) {
      flatRef.current.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      await setOnboardingDone();
      onDone();
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.slide}>
      <Text style={styles.emoji}>{item.emoji}</Text>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  );

  return (
    <LinearGradient colors={[COLORS.dark, COLORS.darkCard]} style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.appName}>
        <Text style={styles.appNameText}>⚡ {STRINGS.appName}</Text>
      </View>

      <FlatList
        ref={flatRef}
        data={STRINGS.onboarding}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        keyExtractor={(_, i) => i.toString()}
      />

      {/* Dots */}
      <View style={styles.dots}>
        {STRINGS.onboarding.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === currentIndex && styles.dotActive]}
          />
        ))}
      </View>

      <TouchableOpacity onPress={goNext} activeOpacity={0.85}>
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          style={styles.btn}
        >
          <Text style={styles.btnText}>
            {currentIndex === STRINGS.onboarding.length - 1
              ? STRINGS.start
              : STRINGS.next}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingVertical: 60 },
  appName: { alignItems: 'center' },
  appNameText: { color: COLORS.white, fontSize: 22, fontWeight: '800', letterSpacing: 1 },
  slide: { width, alignItems: 'center', paddingHorizontal: 40, justifyContent: 'center' },
  emoji: { fontSize: 90, marginBottom: 24 },
  title: { color: COLORS.white, fontSize: 28, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
  subtitle: { color: COLORS.gray, fontSize: 16, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.gray },
  dotActive: { width: 24, backgroundColor: COLORS.primary },
  btn: {
    paddingHorizontal: 60, paddingVertical: 18,
    borderRadius: 50, marginBottom: 10,
  },
  btnText: { color: COLORS.white, fontSize: 18, fontWeight: '800' },
});
