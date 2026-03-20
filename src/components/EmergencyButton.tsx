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
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={styles.text}>SEND ALERT</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.secondary,
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
        shadowOpacity: 0.3,
        shadowOffset: {
            width: 1,    
            height: 1,
        }
    },
    buttonPressed: {
        backgroundColor: colors.primary,
        transform: [{ scale: 0.95 }],
    },
    text: {
        color: colors.white,
        fontSize: 18,
        fontWeight: "bold",
    }
})