import type { ComponentProps } from "react";
import { Pressable, StyleSheet } from "react-native";
import { AppIcon } from "../atoms/AppIcon";
import { profileTokens } from "../theme/profileTokens";

type Props = {
  icon: ComponentProps<typeof AppIcon>["name"];
  label: string;
  selected: boolean;
  onPress: () => void;
};

export const BottomTabItem = ({ icon, label, selected, onPress }: Props) => (
  <Pressable
    accessibilityRole="tab"
    accessibilityLabel={label}
    accessibilityState={{ selected }}
    onPress={onPress}
    style={styles.tab}
  >
    <AppIcon
      name={icon}
      size={25}
      color={selected ? profileTokens.color.accent : profileTokens.color.icon}
    />
  </Pressable>
);

const styles = StyleSheet.create({
  tab: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
  },
});
