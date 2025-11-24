import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, FlatList, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

let AsyncStorage: any = {
  getItem: async () => null,
  setItem: async () => {},
  removeItem: async () => {},
};
try {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
} catch (e) {
  console.warn("AsyncStorage not found. Please install @react-native-async-storage/async-storage");
}

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

export default function Exercise4() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const stored = await AsyncStorage.getItem('todos');
      if (stored) setTodos(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    }
  };

  const saveTodos = async (newTodos: Todo[]) => {
    setTodos(newTodos);
    try {
      await AsyncStorage.setItem('todos', JSON.stringify(newTodos));
    } catch (e) {
      console.error(e);
    }
  };

  const handleAdd = () => {
    if (!text) return;
    if (editingId) {
      const newTodos = todos.map(t => t.id === editingId ? { ...t, text } : t);
      saveTodos(newTodos);
      setEditingId(null);
    } else {
      const newTodo = { id: Date.now().toString(), text, completed: false };
      saveTodos([...todos, newTodo]);
    }
    setText('');
  };

  const handleEdit = (todo: Todo) => {
    setText(todo.text);
    setEditingId(todo.id);
  };

  const handleDelete = (id: string) => {
    const newTodos = todos.filter(t => t.id !== id);
    saveTodos(newTodos);
  };

  const handleToggle = (id: string) => {
    const newTodos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTodos(newTodos);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Nhập công việc"
        />
        <Button title={editingId ? "Sửa" : "Thêm"} onPress={handleAdd} />
      </View>
      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity onPress={() => handleToggle(item.id)} style={{ flex: 1 }}>
              <Text style={[styles.text, item.completed && styles.completed]}>{item.text}</Text>
            </TouchableOpacity>
            <Button title="Sửa" onPress={() => handleEdit(item)} />
            <Button title="Xóa" onPress={() => handleDelete(item.id)} color="red" />
          </View>
        )}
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
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderColor: 'gray',
    borderWidth: 1,
    marginRight: 8,
    paddingHorizontal: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  text: {
    fontSize: 16,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});
