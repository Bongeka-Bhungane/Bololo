import React, { use, useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import colors from "../src/theme/colors";
export default function AlertStatus() {
  const [seconds, setSeconds] = useState(0);
  const [status, setStatus] = useState("Searching for nearest officer...");

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    const statusFlow = setTimeout(() => {
      setStatus("Officer assigned and en route");
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(statusFlow);
    };
  }, []);

  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins} : ${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="shield-checkmark" size={60} color={colors.secondary} />
        <Text style={styles.title}>Emergency Alert Active</Text>
        <Text style={styles.subtitle}>Stay calm. Help is being arranged.</Text>
      </View>

      {/* Timer Card */}
      <View style={styles.timerCard}>
        <Text style={styles.timerLabel}>Elapsed Time</Text>
        <Text style={styles.timer}>{formatTime()}</Text>
      </View>

      {/* Status Card */}
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Response Status</Text>
        <Text style={styles.statusText}>{status}</Text>
      </View>

      {/* Officer Card */}
      <View style={styles.officerCard}>
        <Text style={styles.officerTitle}>Assigned Officer</Text>
        <Text style={styles.officerName}>Officer Mkhize</Text>
        <Text style={styles.officerETA}>ETA: 6 minutes</Text>
      </View>

      {/* Safety Message */}
      <View style={styles.messageCard}>
        <Text style={styles.message}>
          Stay in a safe place if possible. Keep your phone nearby.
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
    marginTop: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.white,
    marginTop: 10,
  },

  subtitle: {
    color: "#d9d9d9",
    marginTop: 8,
    fontSize: 15,
  },

  timerCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    elevation: 8,
  },

  timerLabel: {
    fontSize: 14,
    color: "#777",
  },

  timer: {
    fontSize: 34,
    fontWeight: "bold",
    color: colors.secondary,
    marginTop: 8,
  },

  statusCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    elevation: 8,
  },

  statusTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
  },

  statusText: {
    marginTop: 10,
    fontSize: 16,
    color: "#444",
  },

  officerCard: {
    backgroundColor: "#f5f7fa",
    borderRadius: 20,
    padding: 20,
  },

  officerTitle: {
    fontSize: 14,
    color: "#777",
  },

  officerName: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 5,
  },

  officerETA: {
    fontSize: 15,
    color: colors.secondary,
    marginTop: 5,
  },

  messageCard: {
    padding: 18,
    backgroundColor: "#eef3f7",
    borderRadius: 18,
  },

  message: {
    textAlign: "center",
    color: "#555",
    lineHeight: 22,
  },

  button: {
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
  },

  buttonPressed: {
    backgroundColor: "#8B0000",
  },

  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});