import React from "react";
import { View, StyleSheet, Alert } from "react-native";
import EmergencyButton from "../components/EmergencyButton";
import colors from "../theme/colors";

export default function HomeScreen() {
  const handleEmergency = () => {
    Alert.alert("Emergency Alert Sent");
  };

  return (
    <View style={styles.container}>
      <EmergencyButton onPress={handleEmergency} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
});
