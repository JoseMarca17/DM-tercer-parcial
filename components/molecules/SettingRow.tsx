import type { ComponentProps } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppIcon } from "../atoms/AppIcon";
import { profileTokens } from "../theme/profileTokens";

type Props = {
  label: string;
  icon: ComponentProps<typeof AppIcon>["name"];
  onPress: () => void;
  trailing?: "chevron" | "edit";
};

export const SettingRow = ({
  label,
  icon,
  onPress,
  trailing = "chevron",
}: Props) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={label}
    onPress={onPress}
    style={({ pressed }) => [styles.row, pressed && styles.pressed]}
  >
    <AppIcon name={icon} size={19} color={profileTokens.color.icon} />
    <Text style={styles.label}>{label}</Text>
    <View style={styles.trailing}>
      <AppIcon
        name={trailing === "edit" ? "edit-2" : "chevron-right"}
        size={trailing === "edit" ? 16 : 19}
        color={trailing === "edit" ? profileTokens.color.icon : "#A4ACB7"}
      />
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  pressed: {
    backgroundColor: "#F8F9FB",
  },
  label: {
    flex: 1,
    marginLeft: 12,
    color: profileTokens.color.text,
    fontSize: 16,
  },
  trailing: {
    width: 24,
    alignItems: "flex-end",
  },
});
