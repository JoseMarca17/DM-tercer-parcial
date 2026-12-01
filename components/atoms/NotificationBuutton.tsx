import { Pressable, StyleSheet, Text, View } from "react-native";
import { profileTokens } from "../theme/profileTokens";
import { AppIcon } from "./AppIcon";

type Props = {
  count: number;
  onPress: () => void;
};

export const NotificationButton = ({ count, onPress }: Props) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={"Notificaciones, ${count}, sin leer"}
    hitSlop={8}
    onPress={onPress}
    style={styles.button}
  >
    <AppIcon name="bell" size={20} color="#596474" />
    {count > 0 ? (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{count}</Text>
      </View>
    ) : null}
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: 4,
    right: 3,
    minWidth: 13,
    height: 13,
    paddingHorizontal: 3,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
    backgroundColor: profileTokens.color.badge,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "700",
    lineHeight: 10,
  },
});
