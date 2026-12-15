import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Pressable
              style={[styles.petSelector, { backgroundColor: theme.surface, borderColor: theme.border }]}
              accessibilityRole="button">
              <ThemedText type="smallBold">Leo · 2.5 kg</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">⌄</ThemedText>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Notifications"
              style={[styles.iconButton, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <ThemedText>●</ThemedText>
            </Pressable>
          </View>

          <ThemedText type="subtitle" style={styles.screenTitle}>Today</ThemedText>
          <ThemedText type="smallBold" style={[styles.sectionLabel, { color: theme.danger }]}>
            NEEDS ATTENTION
          </ThemedText>

          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={styles.cardHeading}>
              <View>
                <ThemedText type="default">NextGard Spectra</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">Parasite prevention</ThemedText>
              </View>
              <View style={[styles.pill, { backgroundColor: theme.primarySoft }]}>
                <ThemedText type="small" themeColor="warning">Due today</ThemedText>
              </View>
            </View>
            <Pressable accessibilityRole="button" style={[styles.primaryButton, { backgroundColor: theme.primary }]}>
              <ThemedText type="smallBold" style={styles.primaryButtonText}>✓  Mark Given</ThemedText>
            </Pressable>
          </View>

          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <ThemedText type="default">Low Food Alert</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">Raw Beef Mix · 4 days left</ThemedText>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { backgroundColor: theme.warning, width: '24%' }]} />
            </View>
            <Pressable accessibilityRole="button" style={[styles.secondaryButton, { borderColor: theme.border }]}>
              <ThemedText type="smallBold" themeColor="primary">+ Restock</ThemedText>
            </Pressable>
          </View>

          <ThemedText type="smallBold" style={styles.sectionLabel}>UPCOMING</ThemedText>
          <View style={styles.summaryGrid}>
            <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <ThemedText type="smallBold">Rabies Booster</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">In 42 days</ThemedText>
            </View>
            <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <ThemedText type="smallBold">Last Vet Visit</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">Nov 12 · 2d ago</ThemedText>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  safeArea: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  content: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: BottomTabInset + Spacing.four,
    gap: Spacing.three,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  petSelector: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: 24,
    borderWidth: 1,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenTitle: { marginTop: Spacing.one },
  sectionLabel: { marginTop: Spacing.one },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    gap: Spacing.two,
  },
  cardHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  pill: { borderRadius: 12, paddingHorizontal: Spacing.two, paddingVertical: Spacing.half },
  primaryButton: { minHeight: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  primaryButtonText: { color: '#FFFFFF' },
  secondaryButton: { minHeight: 48, borderWidth: 1, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  progressTrack: { height: 8, borderRadius: 4, backgroundColor: '#E9ECEF', overflow: 'hidden' },
  progressFill: { height: '100%' },
  summaryGrid: { flexDirection: 'row', gap: Spacing.two },
  summaryCard: {
    flex: 1,
    minHeight: 96,
    borderWidth: 1,
    borderRadius: 16,
    padding: Spacing.three,
    gap: Spacing.one,
  },
});
