import { StyleSheet, View } from "react-native";
import { BottomTabItem } from "../molecules/BottomTabItem";
import { profileTokens } from "../theme/profileTokens";

type Props = {
  onHomePress: () => void;
  onCalendarPress: () => void;
};

export const BottomNavigation = ({ onHomePress, onCalendarPress }: Props) => (
  <View accessibilityRole="tablist" style={styles.navigation}>
    <BottomTabItem
      icon="home"
      label="Inicio"
      selected={false}
      onPress={onHomePress}
    />
    <BottomTabItem
      icon="calendar"
      label="Calendario"
      selected={false}
      onPress={onCalendarPress}
    />
    <BottomTabItem
      icon="user"
      label="Perfil"
      selected
      onPress={() => undefined}
    />
  </View>
);

const styles = StyleSheet.create({
  navigation: {
    height: 64,
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: profileTokens.color.divider,
    backgroundColor: profileTokens.color.surface,
  },
});
