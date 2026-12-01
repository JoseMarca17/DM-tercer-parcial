import { StyleSheet, View } from "react-native";
import { ProfileSummary } from "../molecules/ProfileSummary";
import { profileTokens } from "../theme/profileTokens";

type Props = {
  onNotificationsPress: () => void;
};

export const ProfileHeaderCard = ({ onNotificationsPress }: Props) => (
  <View style={styles.card}>
    <ProfileSummary
      name="Sadeq Hossen"
      email="sadekabranding@gmail.com"
      notificationCount={3}
      onNotificationsPress={onNotificationsPress}
    />
  </View>
);

const styles = StyleSheet.create({
  card: {
    minHeight: 70,
    justifyContent: "center",
    borderRadius: profileTokens.radius.card,
    backgroundColor: profileTokens.color.surface,
  },
});
