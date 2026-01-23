import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Skatepark } from '@/models/Skatepark';
import { Colors } from '@/constants/colors';

type Props = {
  park: Skatepark;
  onPress?: () => void;
};

export default function SkateparkCard({ park, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Text style={styles.title}>{park.name}</Text>
      <Text style={styles.zone}>{park.zone}</Text>
      <Text style={styles.desc} numberOfLines={3}>
        {park.description}
      </Text>
      <Text style={styles.features}>
        🏁 Bowl: {'⭐'.repeat(park.features.bowl)} | 💡{' '}
        {park.features.lights ? 'Iluminado' : 'Sin luces'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
  },
  title: {
    color: Colors.highlight,
    fontSize: 18,
    fontWeight: '600',
  },
  zone: {
    color: Colors.accent,
    marginBottom: 6,
  },
  desc: {
    color: Colors.textSecondary,
  },
  features: {
    marginTop: 8,
    color: Colors.textPrimary,
  },
});
