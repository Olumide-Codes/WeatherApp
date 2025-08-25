import React from "react";
import { SafeAreaView } from "react-native";
import WeatherScreen from "./src/WeatherScreen";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WeatherScreen />
    </SafeAreaView>
  );
}