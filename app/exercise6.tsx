import React, { useState } from 'react';
import { View, TextInput, Button, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function Exercise6() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Note: Replace with your own OpenWeatherMap API Key
  const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; 

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError('');
    setWeather(null);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=vi`
      );
      const data = await response.json();
      if (response.ok) {
        setWeather(data);
      } else {
        setError(data.message || 'Lỗi khi lấy dữ liệu');
      }
    } catch (err) {
      setError('Lỗi kết nối');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nhập tên thành phố:</Text>
      <TextInput
        style={styles.input}
        value={city}
        onChangeText={setCity}
        placeholder="Ví dụ: Hanoi"
      />
      <Button title="Xem thời tiết" onPress={fetchWeather} />
      
      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}
      
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {weather && (
        <View style={styles.result}>
          <Text style={styles.info}>Nhiệt độ: {weather.main.temp}°C</Text>
          <Text style={styles.info}>Độ ẩm: {weather.main.humidity}%</Text>
          <Text style={styles.info}>Mô tả: {weather.weather[0].description}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  result: {
    marginTop: 20,
    alignItems: 'center',
  },
  info: {
    fontSize: 18,
    marginBottom: 8,
  },
  error: {
    color: 'red',
    marginTop: 20,
    textAlign: 'center',
  },
});
