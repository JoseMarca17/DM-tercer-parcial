import { StyleSheet, View } from "react-native";
import { SettingRow } from "../molecules/SettingRow";
import { profileTokens } from "../theme/profileTokens";

type Props = {
  onLanguagePress: () => void;
  onFeedbackPress: () => void;
  onRatePress: () => void;
  onUpdatePress: () => void;
};

export const SettingsList = ({
  onLanguagePress,
  onFeedbackPress,
  onRatePress,
  onUpdatePress,
}: Props) => (
  <View style={styles.card}>
    <SettingRow label="Language" icon="type" onPress={onLanguagePress} />
    <SettingRow
      label="Feedback"
      icon="message-circle"
      onPress={onFeedbackPress}
    />
    <SettingRow label="Rate us" icon="star" onPress={onRatePress} />
    <SettingRow
      label="New Version"
      icon="arrow-up-circle"
      onPress={onUpdatePress}
    />
  </View>
);

const styles = StyleSheet.create({
  card: {
    paddingVertical: 2,
    borderRadius: profileTokens.radius.card,
    backgroundColor: profileTokens.color.surface,
  },
});
