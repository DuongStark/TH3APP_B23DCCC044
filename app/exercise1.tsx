import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';

type Student = {
  id: string;
  name: string;
  age: number;
  class: string;
};

const students: Student[] = Array.from({ length: 20 }, (_, i) => ({
  id: i.toString(),
  name: `Sinh viên ${i + 1}`,
  age: 18 + (i % 5),
  class: `Lớp 12A${(i % 3) + 1}`,
}));

export default function Exercise1() {
  const handlePress = (student: Student) => {
    Alert.alert('Thông tin sinh viên', `Tên: ${student.name}`);
  };

  const renderItem = ({ item }: { item: Student }) => (
    <TouchableOpacity style={styles.item} onPress={() => handlePress(item)}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>Tuổi: {item.age}</Text>
      <Text>Lớp: {item.class}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
