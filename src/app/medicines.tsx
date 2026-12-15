import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function MedicinesScreen() {
  const theme = useTheme();
  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="subtitle">Medicines</ThemedText>
          <View style={[styles.segmentedControl, { backgroundColor: theme.backgroundElement }]}>
            <Pressable accessibilityRole="tab" style={[styles.segment, { backgroundColor: theme.primary }]}>
              <ThemedText type="smallBold" style={styles.whiteText}>Active &amp; Due</ThemedText>
            </Pressable>
            <Pressable accessibilityRole="tab" style={styles.segment}>
              <ThemedText type="smallBold" themeColor="textSecondary">History Log</ThemedText>
            </Pressable>
          </View>
          <ThemedText type="smallBold" themeColor="textSecondary">DUE / OVERDUE</ThemedText>
          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <ThemedText type="default">NextGard Spectra</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">Every 30 days</ThemedText>
            <Pressable accessibilityRole="button" style={[styles.primaryButton, { backgroundColor: theme.primary }]}>
              <ThemedText type="smallBold" style={styles.whiteText}>✓  Give</ThemedText>
            </Pressable>
          </View>
          <ThemedText type="smallBold" themeColor="textSecondary">UPCOMING SCHEDULE</ThemedText>
          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <ThemedText type="default">Nobivac DHPPi</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">Annual vaccine · Due Jan 25, 2027</ThemedText>
          </View>
          <Pressable accessibilityRole="button" style={[styles.fab, { backgroundColor: theme.primary }]}>
            <ThemedText type="smallBold" style={styles.whiteText}>+ Add Medicine</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  safeArea: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  content: { padding: Spacing.three, gap: Spacing.three, paddingBottom: BottomTabInset + Spacing.four },
  segmentedControl: { height: 48, flexDirection: 'row', padding: 4, borderRadius: 12 },
  segment: { flex: 1, minHeight: 40, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  card: { borderWidth: 1, borderRadius: 16, padding: Spacing.three, gap: Spacing.two },
  primaryButton: { minHeight: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  whiteText: { color: '#FFFFFF' },
  fab: { minHeight: 48, borderRadius: 24, alignSelf: 'flex-end', paddingHorizontal: Spacing.three, justifyContent: 'center' },
});
