import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home Screen</Text>
      <Button
        title="Go to Detail (Item 1)"
        onPress={() => router.push({ pathname: '/exercise7/(home)/detail', params: { id: '1', name: 'Item 1' } })}
      />
      <View style={{ height: 10 }} />
      <Button
        title="Go to Detail (Item 2)"
        onPress={() => router.push({ pathname: '/exercise7/(home)/detail', params: { id: '2', name: 'Item 2' } })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 20, marginBottom: 20 },
});
