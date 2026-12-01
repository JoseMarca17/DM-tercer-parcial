import type { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { profileTokens } from "../theme/profileTokens";

type Props = {
  children: ReactNode;
  footer: ReactNode;
};

export const ProfileSettingsTemplate = ({ children, footer }: Props) => (
  <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>{children}</View>
      </ScrollView>
      {footer}
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: profileTokens.color.background,
  },
  screen: {
    flex: 1,
    backgroundColor: profileTokens.color.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingTop: profileTokens.spacing.screenTop,
    paddingHorizontal: profileTokens.spacing.screenHorizontal,
    paddingBottom: 24,
  },
});
