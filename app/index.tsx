import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import { router } from "expo-router";
import EmergencyButton from "../src/components/EmergencyButton";
import colors from "../src/theme/colors";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      const formattedTime = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      const formattedDate = now.toLocaleDateString();

      setCurrentTime(`${formattedDate} • ${formattedTime}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleEmergency = () => {
    router.push("/alert-status");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Row */}
      <View style={styles.topRow}>
        <View>
          <Text style={styles.logo}>SECURITY ALERT</Text>
          <Text style={styles.time}>{currentTime}</Text>
        </View>

        <Ionicons
          name="person-circle-outline"
          size={38}
          color="white"
          onPress={() => router.push("/profile")}
        />
      </View>

      {/* Main Card */}
      <View style={styles.mainCard}>
        <Text style={styles.cardTitle}>Emergency Assistance</Text>
        <Text style={styles.cardDescription}>
          Press the emergency button below to alert nearby security officers
          immediately.
        </Text>

        <View style={styles.buttonWrapper}>
          <EmergencyButton onPress={handleEmergency} />
        </View>

        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>System Status</Text>
          <Text style={styles.statusValue}>Active & Monitoring</Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>24/7 Community Protection</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 20,
    justifyContent: "space-between",
  },

  topRow: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.white,
  },

  time: {
    fontSize: 13,
    color: "#d9d9d9",
    marginTop: 5,
  },

  mainCard: {
    backgroundColor: colors.white,
    borderRadius: 30,
    padding: 30,
    elevation: 8,
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },

  cardTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    textAlign: "center",
  },

  cardDescription: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
  },

  buttonWrapper: {
    marginVertical: 35,
    alignItems: "center",
  },

  statusContainer: {
    backgroundColor: "#f5f7fa",
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
  },

  statusLabel: {
    fontSize: 14,
    color: "#666",
  },

  statusValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.secondary,
    marginTop: 5,
  },

  footer: {
    marginBottom: 30,
    alignItems: "center",
  },

  footerText: {
    color: colors.white,
    fontSize: 14,
    opacity: 0.9,
  },
});
