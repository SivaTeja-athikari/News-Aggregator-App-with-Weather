import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Sun, Cloud, CloudRain, Snowflake, CloudLightning, Wind } from "lucide-react-native";
import { AppContext } from "../context/AppContext";

interface Props {
  city: string;
  temp: number;
  condition: string;
  wind: string;
  time: string;
  onTomorrowPress: () => void;
  onWeekPress: () => void;
}

const WeatherCard: React.FC<Props> = ({
  city,
  temp,
  condition,
  wind,
  time,
  onTomorrowPress,
  onWeekPress,
}) => {
  const { unit } = useContext(AppContext);

  const getIcon = (cond: string) => {
    switch (cond) {
      case "Sunny":
      case "Clear":
        return <Sun size={64} color="#f5a623" strokeWidth={1.5} />;
      case "Cloudy":
      case "Clouds":
        return <Cloud size={64} color="#4a90e2" strokeWidth={1.5} />;
      case "Rainy":
      case "Rain":
        return <CloudRain size={64} color="#007AFF" strokeWidth={1.5} />;
      case "Snowy":
      case "Snow":
        return <Snowflake size={64} color="#00bcd4" strokeWidth={1.5} />;
      case "Storm":
      case "Thunderstorm":
        return <CloudLightning size={64} color="#ff4757" strokeWidth={1.5} />;
      default:
        return <Cloud size={64} color="#9e9e9e" strokeWidth={1.5} />;
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{city}</Text>
      <Text style={styles.time}>{time}</Text>
      {getIcon(condition)}
      <Text style={styles.temp}>
        {temp}°{unit === "metric" ? "C" : "F"}
      </Text>
      <Text style={styles.condition}>{condition}</Text>
      <View style={styles.windRow}>
        <Wind size={18} color="#555" />
        <Text style={styles.windText}>{wind}</Text>
      </View>
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button} onPress={onTomorrowPress}>
          <Text style={styles.buttonText}>Tomorrow →</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={onWeekPress}>
          <Text style={styles.buttonText}>Week →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "90%",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginHorizontal: 10,
    marginTop: 20,
    backgroundColor: "rgba(255,255,255,0.95)",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
    alignSelf: "center",
  },
  city: { fontSize: 20, fontWeight: "700", color: "#222" },
  time: { fontSize: 13, color: "#666", marginBottom: 8 },
  temp: { fontSize: 42, fontWeight: "bold", color: "#4A90E2", marginVertical: 8 },
  condition: { fontSize: 18, fontWeight: "600", color: "#444", marginBottom: 4 },
  windRow: { flexDirection: "row", alignItems: "center", marginBottom: 10, marginTop: 4 },
  windText: { fontSize: 14, color: "#555", marginLeft: 6 },
  buttons: { flexDirection: "row", marginTop: 12, gap: 12 },
  button: { backgroundColor: "#4A90E2", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 6 },
  buttonText: { color: "#fff", fontSize: 14, fontWeight: "600" },
});

export default WeatherCard;
