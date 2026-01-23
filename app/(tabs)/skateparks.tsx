import { FlatList, View } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import SkateparkCard from '@/components/common/SkateparkCard';

export default function SkateparksScreen() {
  const skateparks = useSelector(
    (state: RootState) => state.skateparks
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={skateparks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SkateparkCard park={item} />
        )}
      />
    </View>
  );
}
