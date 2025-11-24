import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Danh sách bài tập</ThemedText>
      </ThemedView>
      
      <View style={styles.linkContainer}>
        <Link href="/exercise1" style={styles.link}>
          <ThemedText type="link">Bài 1: Danh sách sinh viên</ThemedText>
        </Link>
        <Link href="/exercise2" style={styles.link}>
          <ThemedText type="link">Bài 2: Form đăng nhập</ThemedText>
        </Link>
        <Link href="/exercise3" style={styles.link}>
          <ThemedText type="link">Bài 3: Đồng hồ đếm ngược</ThemedText>
        </Link>
        <Link href="/exercise4" style={styles.link}>
          <ThemedText type="link">Bài 4: To-Do App</ThemedText>
        </Link>
        <Link href="/exercise5" style={styles.link}>
          <ThemedText type="link">Bài 5: Xem hình ảnh</ThemedText>
        </Link>
        <Link href="/exercise6" style={styles.link}>
          <ThemedText type="link">Bài 6: Thời tiết</ThemedText>
        </Link>
        <Link href="/exercise7" style={styles.link}>
          <ThemedText type="link">Bài 7: App 3 Tab</ThemedText>
        </Link>
        <Link href="/exercise8" style={styles.link}>
          <ThemedText type="link">Bài 8: Danh sách bài viết</ThemedText>
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  titleContainer: {
    marginBottom: 20,
    marginTop: 40,
  },
  linkContainer: {
    gap: 15,
  },
  link: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
});
