import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Pressable } from "react-native";

import MapView, { Marker } from "react-native-maps";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import colors from "../src/theme/colors";

export default function AlertStatusScreen() {
  const [seconds, setSeconds] = useState(0);

  const [officerLocation, setOfficerLocation] = useState({
    latitude: -29.8587,
    longitude: 31.0218,
  });

  const clientLocation = {
    latitude: -29.8565,
    longitude: 31.0245,
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);

      setOfficerLocation((prev) => ({
        latitude: prev.latitude + 0.0001,
        longitude: prev.longitude + 0.0001,
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="shield-checkmark" size={55} color={colors.secondary} />
        <Text style={styles.title}>Officer Responding</Text>
        <Text style={styles.subtitle}>Live tracking active</Text>
      </View>

      {/* Timer */}
      <View style={styles.timerCard}>
        <Text style={styles.timerLabel}>Elapsed Time</Text>
        <Text style={styles.timer}>{formatTime()}</Text>
      </View>

      {/* Map */}
      <View style={styles.mapCard}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: -29.8575,
            longitude: 31.023,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          {/* Client */}
          <Marker coordinate={clientLocation} title="You" />

          {/* Officer */}
          <Marker coordinate={officerLocation} title="Officer Mkhize" />
        </MapView>
      </View>

      {/* Officer Status */}
      <View style={styles.statusCard}>
        <Text style={styles.statusText}>
          Officer Mkhize is approaching your location
        </Text>
      </View>

      {/* Back Button */}
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => router.push("/")}
      >
        <Text style={styles.buttonText}>Back Home</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: 20,
    justifyContent: "space-between",
  },

  header: {
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.white,
    marginTop: 10,
  },

  subtitle: {
    color: "#d9d9d9",
    marginTop: 5,
  },

  timerCard: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
  },

  timerLabel: {
    color: "#777",
  },

  timer: {
    fontSize: 30,
    fontWeight: "bold",
    color: colors.secondary,
    marginTop: 8,
  },

  mapCard: {
    borderRadius: 20,
    overflow: "hidden",
    height: 280,
  },

  map: {
    width: "100%",
    height: "100%",
  },

  statusCard: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 18,
  },

  statusText: {
    textAlign: "center",
    color: colors.primary,
    fontWeight: "600",
  },

  button: {
    backgroundColor: colors.secondary,
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonPressed: {
    backgroundColor: "#8B0000",
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 16,
  },
});
