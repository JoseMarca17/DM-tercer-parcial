import { StyleSheet, Text, View } from "react-native";
import { profileTokens } from "../theme/profileTokens";
import { NotificationButton } from "../atoms/NotificationBuutton";
import { ProfileAvatar } from "../atoms/ProfileAvatar";


type Props = {
  name: string;
  email: string;
  notificationCount: number;
  onNotificationsPress: () => void;
};

export const ProfileSummary = ({
  name,
  email,
  notificationCount,
  onNotificationsPress,
}: Props) => (
  <View style={styles.row}>
    <ProfileAvatar />
    <View style={styles.identity}>
      <Text numberOfLines={1} style={styles.name}>
        {name}
      </Text>
      <Text numberOfLines={1} style={styles.email}>
        {email}
      </Text>
    </View>
    <NotificationButton
      count={notificationCount}
      onPress={onNotificationsPress}
    />
  </View>
);

const styles = StyleSheet.create({
  row: {
    minHeight: 70,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    borderRadius: profileTokens.radius.card,
    backgroundColor: profileTokens.color.surface,
  },
  identity: {
    flex: 1,
    minWidth: 0,
    marginLeft: 16,
  },
  name: {
    color: profileTokens.color.text,
    fontSize: 16,
    fontWeight: "700",
  },
  email: {
    marginTop: 2,
    color: profileTokens.color.textSecondary,
    fontSize: 10,
  },
});
