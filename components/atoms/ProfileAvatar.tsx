import { Image, StyleSheet } from "react-native";

export const ProfileAvatar = () => (
  <Image
    source={require("../../assets/images/profile-avatar.png")}
    style={styles.avatar}
    resizeMode="cover"
    accessible
    accessibilityLabel="Foto de perfil de Sadeq Hossen"
  />
);

const styles = StyleSheet.create({
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 4,
  },
});
