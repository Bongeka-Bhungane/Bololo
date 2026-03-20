import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, SafeAreaView, Text, View, StyleSheet } from "react-native";
import colors from "../src/theme/colors";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="person-circle" size={90} color={colors.secondary} />
        <Text style={styles.name}>Bongeka Bhungane</Text>
        <Text style={styles.role}>Client Account</Text>
      </View>

      <View style={styles.card}>
        <ProfileRow icon="call-outline" label="Phone" value="+27 123 456 789" />
        <ProfileRow
          icon="location-outline"
          label="Address"
          value="123 Main Street, City, Country"
        />
        <ProfileRow
          icon="shield-checkmark-outline"
          label="Emergency Contact"
          value="+27 72 345 6789"
        />
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.logoutButton,
          pressed && styles.logoutPressed,
        ]}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </SafeAreaView>
  );
}

function ProfileRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <Ionicons name={icon} size={22} color={colors.primary} />
      <View style={styles.rowText}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}
 


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: 20,
  },

  header: {
    alignItems: "center",
    marginTop: 30,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.white,
    marginTop: 10,
  },

  role: {
    color: "#d9d9d9",
    marginTop: 5,
    fontSize: 15,
  },

  card: {
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 25,
    marginTop: 35,
    elevation: 8,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  rowText: {
    marginLeft: 15,
  },

  label: {
    fontSize: 13,
    color: "#777",
  },

  value: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.primary,
    marginTop: 3,
  },

  logoutButton: {
    marginTop: 35,
    backgroundColor: colors.secondary,
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
  },

  logoutPressed: {
    backgroundColor: "#8B0000",
  },

  logoutText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
