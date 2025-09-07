import React, { useContext } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import * as Lucide from "lucide-react-native";
import { AppContext } from "../context/AppContext";

interface ForecastItem {
  dt: number;
  temp: { day: number; night: number };
  weather: { main: string }[];
}

interface Props {
  route: { params: { city: string; daily: ForecastItem[] } };
}

const WeeklyForecastScreen: React.FC<Props> = ({ route }) => {
  const { city, daily } = route.params;
  const { unit, convertTemp } = useContext(AppContext);

  const getDayLabel = (dt: number) =>
    new Date(dt * 1000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });

  const getWeatherIcon = (main: string) => {
    if (main === "Clear") return <Lucide.Sun size={30} color="#FFA500" />;
    if (["Clouds", "Mist", "Fog", "Haze"].includes(main))
      return <Lucide.Cloud size={30} color="#777" />;
    if (["Rain", "Drizzle", "Thunderstorm"].includes(main))
      return <Lucide.CloudRain size={30} color="#00BFFF" />;
    if (["Snow"].includes(main))
      return <Lucide.Snowflake size={30} color="#00FFFF" />;
    return <Lucide.Sun size={30} color="#FFA500" />;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{city}</Text>
      <FlatList
        data={daily.slice(1, 8)}
        keyExtractor={(_, index) => index.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.day}>{getDayLabel(item.dt)}</Text>
            {getWeatherIcon(item.weather[0].main)}
            <Text style={styles.temp}>
              {convertTemp(Math.round(item.temp.day))}°
              {unit === "metric" ? "C" : "F"}
            </Text>
            <Text style={styles.weather}>{item.weather[0].main}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F4F6F9" },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
    color: "#000",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 8,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  day: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 6 },
  temp: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
    color: "#000",
  },
  weather: { fontSize: 14, color: "#555", marginTop: 4 },
});

export default WeeklyForecastScreen;
