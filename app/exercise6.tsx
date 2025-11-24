import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Exercise6() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Note: Replace with your own OpenWeatherMap API Key
  const API_KEY = '701c5c674ee9ad775ffbc9c3f678cfdd'; 

  const fetchWeather = async () => {
    if (!city.trim()) return;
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
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Weather App</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.inputWrapper}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            value={city}
            onChangeText={setCity}
            placeholder="Enter city name (e.g. Hanoi)"
            placeholderTextColor="#999"
            onSubmitEditing={fetchWeather}
          />
        </View>
        <TouchableOpacity style={styles.searchButton} onPress={fetchWeather}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        {loading && <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 50 }} />}
        
        {error ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={50} color="#F44336" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {weather && (
          <View style={styles.weatherCard}>
            <View style={styles.weatherHeader}>
              <Text style={styles.cityName}>{weather.name}, {weather.sys.country}</Text>
              <Text style={styles.date}>{new Date().toLocaleDateString()}</Text>
            </View>
            
            <View style={styles.weatherMain}>
              <Ionicons name="partly-sunny" size={80} color="#FFB300" />
              <Text style={styles.temperature}>{Math.round(weather.main.temp)}°</Text>
              <Text style={styles.description}>{weather.weather[0].description}</Text>
            </View>

            <View style={styles.detailsContainer}>
              <View style={styles.detailItem}>
                <Ionicons name="water-outline" size={24} color="#2196F3" />
                <Text style={styles.detailValue}>{weather.main.humidity}%</Text>
                <Text style={styles.detailLabel}>Humidity</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="speedometer-outline" size={24} color="#4CAF50" />
                <Text style={styles.detailValue}>{weather.wind.speed} m/s</Text>
                <Text style={styles.detailLabel}>Wind</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="thermometer-outline" size={24} color="#F44336" />
                <Text style={styles.detailValue}>{Math.round(weather.main.feels_like)}°</Text>
                <Text style={styles.detailLabel}>Feels Like</Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  searchContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 10,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  searchButton: {
    backgroundColor: '#2196F3',
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 20,
    height: 50,
    shadowColor: "#2196F3",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  searchButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  errorContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  errorText: {
    marginTop: 10,
    color: '#F44336',
    fontSize: 16,
  },
  weatherCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 25,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  weatherHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  weatherMain: {
    alignItems: 'center',
    marginBottom: 30,
  },
  temperature: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#333',
    includeFontPadding: false,
  },
  description: {
    fontSize: 20,
    color: '#666',
    textTransform: 'capitalize',
    marginTop: -10,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 20,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 5,
  },
  detailLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
});
