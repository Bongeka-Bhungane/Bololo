import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import { router } from "expo-router";
import EmergencyButton from "../src/components/EmergencyButton";
import colors from "../src/theme/colors";

export default function HomeScreen() {
  const handleEmergency = () => {
    router.push("/alert-status");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>SECURITY ALERT</Text>
        <Text style={styles.subtitle}>
          Fast emergency response when you need it
        </Text>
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
    justifyContent: "space-between",
  },

  header: {
    marginTop: 30,
    alignItems: "center",
  },

  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: colors.white,
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 15,
    color: "#d9d9d9",
    marginTop: 8,
    textAlign: "center",
  },

  mainCard: {
    backgroundColor: colors.white,
    borderRadius: 30,
    padding: 30,
    marginVertical: 20,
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
