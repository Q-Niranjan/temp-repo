import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>Agent POC</Text>
      <Text style={styles.title}>Agent App</Text>
      <Text style={styles.subtitle}>
        Host wires config, auth, and routes. Features ship APIs and UI in SDKs.
      </Text>

      <Link href={{ pathname: '/intake', params: { action: 'new' } }} asChild>
        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryLabel}>Create new intake</Text>
        </Pressable>
      </Link>

      <Link href={{ pathname: '/intake', params: { action: 'view' } }} asChild>
        <Pressable style={styles.secondaryButton}>
          <Text style={styles.secondaryLabel}>View old intake</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  eyebrow: {
    fontSize: 13,
    color: '#667085',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#475467',
    lineHeight: 22,
    marginBottom: 28,
  },
  primaryButton: {
    backgroundColor: '#175CD3',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryLabel: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  secondaryButton: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#000000',
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryLabel: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 15,
  },
});