import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function VetScreen() {
  const theme = useTheme();
  return (
    <ThemedView style={[styles.container, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="subtitle">Vet &amp; Documents</ThemedText>
          <Pressable
            accessibilityRole="button"
            style={[
              styles.upload,
              { backgroundColor: theme.surface, borderColor: theme.primary },
            ]}>
            <ThemedText type="default">Upload Vet PDF or Receipt</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Scan vaccine records and invoices
            </ThemedText>
          </Pressable>
          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <ThemedText type="small" themeColor="textSecondary">
              Nov 12, 2026 · AniCura Hospital
            </ThemedText>
            <ThemedText type="default">Annual check-up</ThemedText>
            <View style={[styles.tag, { backgroundColor: theme.primarySoft }]}>
              <ThemedText type="small" themeColor="primary">
                Vaccine PDF
              </ThemedText>
            </View>
          </View>
          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <ThemedText type="small" themeColor="textSecondary">
              Nov 12, 2026 · AniCura Hospital
            </ThemedText>
            <ThemedText type="default">1 vaccine found in document</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Nobivac DHPPi · Administered Nov 12, 2026
            </ThemedText>
            <Pressable
              accessibilityRole="button"
              style={[styles.primaryButton, { backgroundColor: theme.primary }]}>
              <ThemedText type="smallBold" style={styles.whiteText}>
                ✓  Save to Medicines
              </ThemedText>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  safeArea: { flex: 1, width: '100%', maxWidth: MaxContentWidth },
  content: { padding: Spacing.three, gap: Spacing.three, paddingBottom: BottomTabInset + Spacing.four },
  upload: {
    minHeight: 128,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.three,
    gap: Spacing.one,
  },
  card: { borderWidth: 1, borderRadius: 16, padding: Spacing.three, gap: Spacing.two },
  tag: { alignSelf: 'flex-start', borderRadius: 12, paddingHorizontal: Spacing.two, paddingVertical: Spacing.half },
  primaryButton: { minHeight: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: Spacing.one },
  whiteText: { color: '#FFFFFF' },
});
