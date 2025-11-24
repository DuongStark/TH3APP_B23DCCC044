import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const items = [
    { id: '1', name: 'Analytics', icon: 'bar-chart', color: '#4CAF50' },
    { id: '2', name: 'Messages', icon: 'chatbubbles', color: '#2196F3' },
    { id: '3', name: 'Settings', icon: 'settings', color: '#9E9E9E' },
    { id: '4', name: 'Support', icon: 'help-buoy', color: '#FF9800' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Home</Text>
        <Text style={styles.subtitle}>Select an option below</Text>
      </View>

      <View style={styles.grid}>
        {items.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.card}
            onPress={() => router.push({
              pathname: '/exercise7/(home)/detail',
              params: { id: item.id, name: item.name }
            })}
          >
            <Ionicons name={item.icon as any} size={32} color={item.color} />
            <Text style={styles.cardText}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20, justifyContent: 'center' },
  header: { marginBottom: 40, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 5 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardText: { marginTop: 10, fontSize: 16, fontWeight: '500', color: '#333' },
});
