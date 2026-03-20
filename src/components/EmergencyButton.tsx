import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import colors from "../theme/colors";

type Props = {
  onPress: () => void;
};

export default function EmergencyButton({ onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
    >
      <Text style={styles.text}>ALERT!!</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: colors.secondary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
    shadowOpacity: 0.25,
    shadowRadius: 15,
  },

  buttonPressed: {
    backgroundColor: "#8B0000",
    transform: [{ scale: 0.95 }],
  },

  text: {
    color: colors.white,
    fontSize: 34,
    fontWeight: "bold",
    letterSpacing: 2,
  },
});
