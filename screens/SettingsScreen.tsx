import React, { useContext, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../context/AppContext';
import {
  Thermometer,
  Newspaper,
  Sun,
  CloudRain,
  Cloud,
} from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const availableCategories = [
  { name: 'general', icon: <Sun size={18} color="#f5a623" /> },
  { name: 'depressing', icon: <Cloud size={18} color="#4a90e2" /> },
  { name: 'fear', icon: <CloudRain size={18} color="#007AFF" /> },
  { name: 'winning', icon: <Sun size={18} color="#FFD700" /> },
];

const temperatureOptions = [
  { label: 'Celsius (°C)', value: 'metric', icon: <Sun size={18} color="#f5a623" /> },
  { label: 'Fahrenheit (°F)', value: 'imperial', icon: <Thermometer size={18} color="#007AFF" /> },
];

const SettingsScreen: React.FC = () => {
  const { unit, setUnit, categories, setCategories } = useContext(AppContext);

  const toggleCategory = (category: string, value: boolean) => {
    setCategories((prev: string[]) => {
      if (value) return prev.includes(category) ? prev : [...prev, category];
      else return prev.filter((cat) => cat !== category);
    });
  };

  const saveSettings = async () => {
    try {
      await AsyncStorage.setItem('settings', JSON.stringify({ unit, categories }));
      Alert.alert('✅ Success', 'Your settings have been saved!');
    } catch (error) {
      Alert.alert('⚠️ Error', 'Failed to save settings.');
    }
  };

  const loadSettings = async () => {
    try {
      const saved = await AsyncStorage.getItem('settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.unit) setUnit(parsed.unit);
        if (parsed.categories) setCategories(parsed.categories);
      }
    } catch (error) {
      console.log('Error loading settings', error);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Thermometer size={20} color="#007AFF" />
          <Text style={styles.cardTitle}>Temperature Unit</Text>
        </View>
        {temperatureOptions.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={styles.tempOption}
            onPress={() => setUnit(opt.value as 'metric' | 'imperial')}
          >
            <View style={styles.iconLabel}>
              {opt.icon}
              <Text style={styles.switchLabel}>{opt.label}</Text>
            </View>
            <Switch
              value={unit === opt.value}
              onValueChange={() => setUnit(opt.value as 'metric' | 'imperial')}
            />
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Newspaper size={20} color="#FF9500" />
          <Text style={styles.cardTitle}>News Categories</Text>
        </View>
        {availableCategories.map((category) => (
          <View key={category.name} style={styles.switchRow}>
            <View style={styles.iconLabel}>
              {category.icon}
              <Text style={styles.switchLabel}>{category.name}</Text>
            </View>
            <Switch
              value={categories.includes(category.name)}
              onValueChange={(value) => toggleCategory(category.name, value)}
            />
          </View>
        ))}
      </View>
      <TouchableOpacity style={styles.saveButton} onPress={saveSettings}>
        <Text style={styles.saveButtonText}>Save Settings</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 8 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#111' },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 8 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#222' },

  tempOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },
  picker: { height: 50, width: '100%', color: '#000' },

  switchRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 8, alignItems: 'center' },
  switchLabel: { textTransform: 'capitalize', fontSize: 15, color: '#333', marginLeft: 6 },
  iconLabel: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  saveButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 'auto',
  },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default SettingsScreen;
