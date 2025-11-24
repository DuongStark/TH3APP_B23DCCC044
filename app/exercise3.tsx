import React, { useEffect, useRef, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, Vibration, View } from 'react-native';

export default function Exercise3() {
  const [seconds, setSeconds] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
      Vibration.vibrate();
      alert("Time's up");
    }
  }, [timeLeft, isRunning]);

  const handleStart = () => {
    const s = parseInt(seconds, 10);
    if (isNaN(s) || s <= 0) return;
    
    setTimeLeft(s);
    setIsRunning(true);

    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nhập số giây"
        keyboardType="numeric"
        value={seconds}
        onChangeText={setSeconds}
      />
      <Button title="Start" onPress={handleStart} disabled={isRunning} />
      <Text style={styles.timer}>{timeLeft}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '100%',
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  timer: {
    fontSize: 48,
    marginTop: 20,
  },
});
