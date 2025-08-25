import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { states } from "./states";
import { fetchWeather } from "./WeatherApi";
import WeatherCard from "./WeatherCard";

export default function WeatherScreen() {
  const [weather, setWeather] = useState(null);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = async () => {
    const lowerSearch = search.trim().toLowerCase();
    const foundState = Object.keys(states).find(
      (state) => state.toLowerCase() === lowerSearch
    );

    if (foundState) {
      const { lat, lon } = states[foundState];
      const data = await fetchWeather(lat, lon, foundState);
      if (data) {
        setWeather(data);
        setLocation(foundState);
      }
    } else {
      alert("Location not found");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <Image
        style={StyleSheet.absoluteFillObject}
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2mpQmTf4H1JBcadNQR8g2dffu015aEmKXqvJk-gIHdJPLWVqMM2uY9As&s=10",
        }}
        blurRadius={2}
      />
      <Text style={styles.header}>WEATHER</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Search for State"
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity onPress={handleSearch} style={styles.search}>
          <AntDesign name="search1" size={19} color="black" />
        </TouchableOpacity>
      </View>

      {weather ? (
        <WeatherCard weather={weather} location={location} />
      ) : (
        <Text style={styles.weatherText}>Search Weather</Text>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  header: {
    color: "#3584f2",
    fontSize: 35,
    textAlign: "left",
    fontWeight: "bold",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    paddingLeft: 10,
    width: "80%",
    elevation: 7,
    borderRadius: 5,
    height: 40,
  },
  search: {
    backgroundColor: "white",
    height: 40,
    borderRadius: 25,
    marginLeft: 8,
    width: "18%",
    alignItems: "center",
    justifyContent: "center",
    elevation: 7,
  },
  weatherText: {
    color: "white",
    fontSize: 16,
    marginBottom: 10,
  },
});