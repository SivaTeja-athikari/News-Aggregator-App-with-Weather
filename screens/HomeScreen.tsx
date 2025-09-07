import React, { useEffect, useContext, useState, useCallback } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Linking,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { getWeatherByCoords } from '../services/WeatherService';
import { getNews } from '../services/NewsService';
import { AppContext } from '../context/AppContext';
import WeatherCard from '../components/WeatherCard';
import { useNavigation } from '@react-navigation/native';

interface NewsArticle {
  title: string;
  description?: string;
  url: string;
}

const HomeScreen: React.FC = () => {
  const { unit, setWeatherCondition, setTemperature, categories, convertTemp } =
    useContext(AppContext);

  const [weather, setWeather] = useState<any>(null);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation: any = useNavigation();

  const openAppSettings = () => {
    Alert.alert(
      'Location Required',
      'Please enable location permission in settings to get weather updates.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() },
      ],
    );
  };

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
        ]);

        const hasPermission =
          granted['android.permission.ACCESS_FINE_LOCATION'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted['android.permission.ACCESS_COARSE_LOCATION'] ===
            PermissionsAndroid.RESULTS.GRANTED;

        if (!hasPermission) openAppSettings();
        return hasPermission;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      setLoading(false);
      return;
    }

    Geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;
        try {
          console.log("Fetching weather for coords:", latitude, longitude);
          const weatherData: any = await getWeatherByCoords(latitude, longitude, unit);
          console.log("Fetched weatherData:", weatherData);

          const current = weatherData.hourly?.[0] || {
            temp: 0,
            wind_speed: 0,
            weather: [{ main: 'Clear', description: 'Clear Sky' }],
          };

          setTemperature(typeof current.temp === 'number' ? current.temp : current.temp.day);
          setWeatherCondition(current.weather?.[0]?.main);

          setWeather({
            ...weatherData,
            main: { temp: typeof current.temp === 'number' ? current.temp : current.temp.day, wind: current.wind_speed || 0 },
            weather: current.weather || [{ main: 'Clear' }],
          });

          const category = categories.length > 0 ? categories[0] : 'general';
          const newsData = await getNews('us', category);
          setNews(newsData);
        } catch (error) {
          console.error('Error fetching data:', error);
          setWeather({
            coord: { lat: latitude, lon: longitude },
            hourly: [],
            daily: [],
            main: { temp: 0, wind: 0 },
            weather: [{ main: 'Clear' }],
            name: 'Unknown City',
          });
        } finally {
          setLoading(false);
        }
      },
      error => {
        console.error('Geolocation error', error);
        Alert.alert(
          'Location Error',
          'Unable to get your location. Please enable location services.',
          [{ text: 'OK' }],
        );
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
    );
  }, [unit, setTemperature, setWeatherCondition, categories]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const getWeatherCondition = (main: string): string => {
    if (main === 'Clear') return 'Sunny';
    if (['Clouds', 'Mist', 'Fog', 'Haze'].includes(main)) return 'Cloudy';
    if (['Rain', 'Drizzle', 'Thunderstorm'].includes(main)) return 'Rainy';
    if (['Snow'].includes(main)) return 'Snowy';
    if (['Storm'].includes(main)) return 'Storm';
    return 'Default';
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  const weatherMain = weather?.weather?.[0]?.main || '';
  const condition = getWeatherCondition(weatherMain);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F6F9" />
      <View style={styles.container}>
        {weather && (
          <WeatherCard
            city={weather.name || 'Your City'}
            temp={convertTemp(Math.round(weather.main.temp))}
            condition={condition}
            wind={`${Math.floor(weather.main.wind)} km/h`}
            time={new Date().toLocaleTimeString()}
            onTomorrowPress={() =>
              navigation.navigate('TomorrowForecastScreen', { city: weather.name, hourly: weather.hourly,})
            }
            onWeekPress={() =>
              navigation.navigate('WeeklyForecastScreen', { city: weather.name, daily: weather.daily })
            }
          />
        )}

        <Text style={styles.newsHeading}>Top News</Text>

        <FlatList
          data={news}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => Linking.openURL(item.url)}
              style={styles.newsCard}>
              <Text style={styles.newsTitle}>{item.title}</Text>
              {item.description && <Text style={styles.newsDesc}>{item.description}</Text>}
            </TouchableOpacity>
          )}
          ListEmptyComponent={<Text style={styles.noNewsText}>No news available</Text>}
          contentContainerStyle={{ paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F6F9' },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  loadingContainer: { justifyContent: 'center', alignItems: 'center' },
  newsHeading: { fontSize: 22, fontWeight: '700', color: '#222', marginTop: 30, marginBottom: 15, letterSpacing: 0.5 },
  newsCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.12, shadowRadius: 8, elevation: 5 },
  newsTitle: { fontSize: 17, fontWeight: '600', color: '#111' },
  newsDesc: { marginTop: 6, fontSize: 14, color: '#555' },
  noNewsText: { color: '#777', textAlign: 'center', marginTop: 20, fontSize: 16 },
});

export default HomeScreen;
