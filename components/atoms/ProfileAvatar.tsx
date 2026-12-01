import { StyleSheet, Text, View } from "react-native";
import { profileTokens } from "../theme/profileTokens";

export const ProfileAvatar = () => (
  <View
    accessible
    accessibilityRole="image"
    accessibilityLabel="Foto de perfil de Sadeq Hossen"
    style={styles.avatar}
  >
    <Text style={styles.initials} accessibilityElementsHidden>
      SH
    </Text>
  </View>
);

const styles = StyleSheet.create({
  avatar: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: profileTokens.radius.avatar,
    backgroundColor: "#E8EDF2",
  },
  initials: {
    color: profileTokens.color.text,
    fontSize: 13,
    fontWeight: "700",
  },
});
