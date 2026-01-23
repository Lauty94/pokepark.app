import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SKATEPARKS } from '@/constants/skateparks';

export default function SkateparkDetailScreen() {
  const { id } = useLocalSearchParams();
  const skatepark = SKATEPARKS.find((p) => p.id === id);

  if (!skatepark) {
    return <Text>Skatepark no encontrado</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{skatepark.name}</Text>
      <Text>Zona: {skatepark.zone}</Text>
      <Text>Horario: {skatepark.open}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
});
