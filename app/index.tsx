import React from "react";
import {View, StyleSheet, Alert} from "react-native";
import EmergencyButton from "../src/components/EmergencyButton";
import colors from "../src/theme/colors";

export default function App() {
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
