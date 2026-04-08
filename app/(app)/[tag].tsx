import { View } from 'react-native';
import { Text } from 'react-native-paper';
import { useLocalSearchParams } from 'expo-router';

export default function ShopMenuScreen() {
  const { tag } = useLocalSearchParams<{ tag: string }>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>ShopMenu: {tag}</Text>
    </View>
  );
}
