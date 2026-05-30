import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={styles.title}>Claude Code Mobile</Text>
        <Text style={styles.subtitle}>環境設定確認アプリ</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>カウンター</Text>
        <Text style={styles.count}>{count}</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.buttonMinus]} onPress={() => setCount(c => c - 1)}>
            <Text style={styles.buttonText}>−</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.buttonReset]} onPress={() => setCount(0)}>
            <Text style={styles.buttonText}>リセット</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.buttonPlus]} onPress={() => setCount(c => c + 1)}>
            <Text style={styles.buttonText}>＋</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>環境情報</Text>
        <Text style={styles.infoText}>✅ React Native (Expo) 動作確認</Text>
        <Text style={styles.infoText}>✅ JavaScript / JSX</Text>
        <Text style={styles.infoText}>✅ State 管理 (useState)</Text>
        <Text style={styles.infoText}>✅ タッチイベント</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
  },
  header: {
    marginTop: 40,
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a202c',
  },
  subtitle: {
    fontSize: 14,
    color: '#718096',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    width: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: '#718096',
    marginBottom: 12,
  },
  count: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#4a90d9',
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    minWidth: 72,
    alignItems: 'center',
  },
  buttonMinus: {
    backgroundColor: '#fc8181',
  },
  buttonPlus: {
    backgroundColor: '#68d391',
  },
  buttonReset: {
    backgroundColor: '#a0aec0',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a202c',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#4a5568',
    marginBottom: 6,
  },
});
