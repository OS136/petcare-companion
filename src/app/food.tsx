import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function FoodScreen() {
  const theme = useTheme();
  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="subtitle">Food &amp; Diet</ThemedText>
          <View style={[styles.banner, { backgroundColor: theme.primarySoft }]}>
            <ThemedText type="smallBold" themeColor="primary">
              Daily target: 300 g / day · Raw + kibble
            </ThemedText>
          </View>
          <ThemedText type="smallBold" themeColor="textSecondary">
            CURRENT STOCK
          </ThemedText>
          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <ThemedText type="default">Fresh Minced Turkey &amp; Organs</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Raw · Special diet
            </ThemedText>
            <View style={[styles.progressTrack, { backgroundColor: theme.backgroundElement }]}>
              <View style={[styles.progressFill, { backgroundColor: theme.primary, width: '24%' }]} />
            </View>
            <ThemedText type="small">1.2 kg left of 5.0 kg</ThemedText>
            <ThemedText type="small" themeColor="warning">
              ! 4 days left
            </ThemedText>
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                style={[styles.action, { borderColor: theme.border }]}>
                <ThemedText type="smallBold">−300g Today</ThemedText>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                style={[styles.action, { borderColor: theme.border }]}>
                <ThemedText type="smallBold" themeColor="primary">
                  + Restock
                </ThemedText>
              </Pressable>
            </View>
          </View>
          <Pressable accessibilityRole="button" style={[styles.fab, { backgroundColor: theme.primary }]}>
            <ThemedText type="smallBold" style={styles.whiteText}>
              + Log Food Purchase
            </ThemedText>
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
  banner: { minHeight: 48, borderRadius: 12, paddingHorizontal: Spacing.three, justifyContent: 'center' },
  card: { borderWidth: 1, borderRadius: 16, padding: Spacing.three, gap: Spacing.two },
  progressTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%' },
  actions: { flexDirection: 'row', gap: Spacing.two },
  action: { flex: 1, minHeight: 48, borderWidth: 1, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  fab: { minHeight: 48, borderRadius: 24, alignSelf: 'flex-end', paddingHorizontal: Spacing.three, justifyContent: 'center' },
  whiteText: { color: '#FFFFFF' },
});
