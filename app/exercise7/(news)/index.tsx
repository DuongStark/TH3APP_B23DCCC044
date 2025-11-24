import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

const news = [
  { id: '1', title: 'Tech Trends 2025', date: '2h ago', img: 'https://picsum.photos/200' },
  { id: '2', title: 'Global Markets', date: '4h ago', img: 'https://picsum.photos/201' },
  { id: '3', title: 'Healthy Living', date: '5h ago', img: 'https://picsum.photos/202' },
  { id: '4', title: 'Space Mission', date: '1d ago', img: 'https://picsum.photos/203' },
];

export default function NewsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Latest News</Text>
      <FlatList
        data={news}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.img }} style={styles.img} />
            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  item: { flexDirection: 'row', marginBottom: 20, alignItems: 'center' },
  img: { width: 60, height: 60, borderRadius: 10, backgroundColor: '#eee' },
  textContainer: { marginLeft: 15, flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  date: { fontSize: 14, color: '#888', marginTop: 4 },
});
