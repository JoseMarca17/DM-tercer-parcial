import { StyleSheet, View } from "react-native";
import { SettingRow } from "../molecules/SettingRow";
import { profileTokens } from "../theme/profileTokens";

type Props = {
  onPress: () => void;
};

export const AccountSettingCard = ({ onPress }: Props) => (
  <View style={styles.card}>
    <SettingRow
      label="Account Setting"
      icon="user"
      trailing="edit"
      onPress={onPress}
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
