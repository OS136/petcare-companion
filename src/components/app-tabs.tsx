import { NativeTabs } from 'expo-router/native-tabs';
import { useColorScheme } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Today</NativeTabs.Trigger.Label>
        <Ionicons name="calendar" size={24} color={colors.text} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="medicines">
        <NativeTabs.Trigger.Label>Medicines</NativeTabs.Trigger.Label>
        <Ionicons name="medical" size={24} color={colors.text} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="vet">
        <NativeTabs.Trigger.Label>Vet & Docs</NativeTabs.Trigger.Label>
        <Ionicons name="document-text" size={24} color={colors.text} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="food">
        <NativeTabs.Trigger.Label>Food & Diet</NativeTabs.Trigger.Label>
        <Ionicons name="nutrition" size={24} color={colors.text} />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
