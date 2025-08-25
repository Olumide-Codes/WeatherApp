import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function WeatherCard({ weather, location }) {
  return (
    <View style={styles.body}>
      <Text style={styles.locationText}>{location}</Text>
      <Text style={styles.weatherText1}>{weather.current.temperature_2m}°</Text>
      <Text style={styles.weatherText}>
        Now: {weather.current.is_day ? "Daytime" : "Nighttime"}
      </Text>
      <Text style={styles.weatherText}>
        Raining Now: {weather.current.rain > 0 ? "Yes" : "No"}
      </Text>
      <Text style={styles.weatherText}>
        Max Temp Today: {weather.daily.apparent_temperature_max[0]}°C
      </Text>
      <Text style={styles.weatherText}>
        Min Temp Today: {weather.daily.apparent_temperature_min[0]}°C
      </Text>
      <Text style={styles.weatherText}>
        Rain Today: {weather.daily.rain_sum[0]} mm
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 10,
  },
  weatherText1: {
    fontSize: 120,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  weatherText: {
    color: "white",
    fontSize: 16,
    marginBottom: 10,
  },
  locationText: {
    color: "#ffd700",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
});