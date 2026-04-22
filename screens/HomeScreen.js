import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const benefits = [
  'Unlimited access to cardio and strength zones',
  'Free fitness assessment with a trainer',
  'Nutrition tips and weekly wellness check-ins',
];

const classes = [
  { time: '6:30 AM', name: 'Power HIIT', coach: 'Coach Maya' },
  { time: '12:00 PM', name: 'Core Burn', coach: 'Coach Alex' },
  { time: '6:00 PM', name: 'Yoga Flow', coach: 'Coach Nina' },
];

export default function HomeScreen() {
  const [name, setName] = useState('');

  const showJoinAlert = () => {
    const memberName = name.trim() || 'Future Member';
    Alert.alert(
      'Welcome to Gillona Fitness',
      `${memberName}, your fitness journey starts here. Tap sign up next to continue.`,
    );
  };

  const showWorkoutAlert = () => {
    Alert.alert(
      'Featured Workout',
      'Today: Full Body Strength Circuit - 4 rounds of squats, push-ups, lunges, and planks.',
    );
  };

  const showScheduleAlert = () => {
    Alert.alert('Class Schedule', 'Your next available class today is Yoga Flow at 6:00 PM.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Text style={styles.brand}>Gillona Fitness Club</Text>
          <Text style={styles.heroTitle}>Train stronger. Feel better. Stay consistent.</Text>
          <Text style={styles.heroText}>
            Welcome back to your all-in-one gym space for workouts, classes, and member perks.
          </Text>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Member name</Text>
            <TextInput
              placeholder="Enter your name"
              placeholderTextColor="#6b7280"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.primaryButton} onPress={showJoinAlert}>
              <Text style={styles.primaryButtonText}>Join Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} onPress={showScheduleAlert}>
              <Text style={styles.secondaryButtonText}>View Classes</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Today&apos;s Featured Workout</Text>
            <TouchableOpacity style={styles.smallButton} onPress={showWorkoutAlert}>
              <Text style={styles.smallButtonText}>Details</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.workoutName}>Full Body Strength Circuit</Text>
          <Text style={styles.sectionText}>
            Build endurance with a balanced mix of lower body, upper body, and core exercises in
            just 35 minutes.
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Class Schedule</Text>
          <View style={styles.scheduleList}>
            {classes.map((item) => (
              <View key={item.time} style={styles.scheduleRow}>
                <View>
                  <Text style={styles.scheduleTime}>{item.time}</Text>
                  <Text style={styles.scheduleName}>{item.name}</Text>
                </View>
                <Text style={styles.scheduleCoach}>{item.coach}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Member Benefits</Text>
          <View style={styles.benefitsList}>
            {benefits.map((benefit) => (
              <View key={benefit} style={styles.benefitRow}>
                <View style={styles.benefitDot} />
                <Text style={styles.benefitText}>{benefit}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.fullWidthButton} onPress={showJoinAlert}>
            <Text style={styles.fullWidthButtonText}>Sign Up Today</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },
  container: {
    padding: 20,
    gap: 18,
  },
  heroCard: {
    backgroundColor: '#0f172a',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#0f172a',
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  brand: {
    color: '#f59e0b',
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 36,
    marginBottom: 10,
  },
  heroText: {
    color: '#cbd5e1',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  inputSection: {
    marginBottom: 18,
  },
  inputLabel: {
    color: '#e2e8f0',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#111827',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#f59e0b',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#94a3b8',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#1e293b',
  },
  secondaryButtonText: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: '700',
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 20,
    shadowColor: '#0f172a',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  sectionTitle: {
    flex: 1,
    color: '#0f172a',
    fontSize: 20,
    fontWeight: '800',
  },
  sectionText: {
    color: '#475569',
    fontSize: 15,
    lineHeight: 22,
  },
  workoutName: {
    color: '#f59e0b',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  smallButton: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  smallButtonText: {
    color: '#0369a1',
    fontWeight: '700',
    fontSize: 13,
  },
  scheduleList: {
    gap: 12,
    marginTop: 14,
  },
  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    padding: 14,
  },
  scheduleTime: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  scheduleName: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '600',
  },
  scheduleCoach: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '600',
  },
  benefitsList: {
    gap: 12,
    marginTop: 16,
    marginBottom: 20,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  benefitDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#f59e0b',
    marginTop: 6,
  },
  benefitText: {
    flex: 1,
    color: '#334155',
    fontSize: 15,
    lineHeight: 22,
  },
  fullWidthButton: {
    backgroundColor: '#0f172a',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  fullWidthButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
