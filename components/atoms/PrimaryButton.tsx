import { Pressable, StyleSheet, Text } from "react-native";
import { profileTokens } from "../theme/profileTokens";

type Props = {
  title: string;
  onPress: () => void;
};

export const PrimaryButton = ({ title, onPress }: Props) => (
  <Pressable
    accessibilityRole="button"
    hitSlop={4}
    onPress={onPress}
    style={({ pressed }) => [styles.button, pressed && styles.pressed]}
  >
    <Text style={styles.label}>{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    width: 112,
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: profileTokens.radius.button,
    backgroundColor: profileTokens.color.danger,
  },
  pressed: {
    opacity: 0.82,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
