import { Link, Tabs } from 'expo-router';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const TAB_COLOR = '#000000';

function TabFooter() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <Link href="/" asChild>
        <Pressable style={styles.item} accessibilityRole="button">
          <FontAwesome name="home" size={22} color={TAB_COLOR} />
          <Text style={styles.label}>Home</Text>
        </Pressable>
      </Link>
      <Link href="/intake" asChild>
        <Pressable style={styles.item} accessibilityRole="button">
          <FontAwesome name="file-text-o" size={20} color={TAB_COLOR} />
          <Text style={styles.label}>Intake</Text>
        </Pressable>
      </Link>
    </View>
  );
}

export default function TabLayout() {
  return (
    <View style={styles.root}>
      <Tabs
        tabBar={() => null}
        screenOptions={{
          headerShown: true,
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="intake" options={{ title: 'Intake' }} />
      </Tabs>
      <TabFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  bar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#D0D5DD',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 10,
    minHeight: 56,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: TAB_COLOR,
  },
});
