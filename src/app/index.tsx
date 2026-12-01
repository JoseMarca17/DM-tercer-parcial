import { Alert, StyleSheet, View } from "react-native";
import { PrimaryButton } from "../../components/atoms/PrimaryButton";
import { AccountSettingCard } from "../../components/organisms/AccountSettingCard";
import { BottomNavigation } from "../../components/organisms/BottomNavigation";
import { ProfileHeaderCard } from "../../components/organisms/ProfileHeaderCard";
import { SettingsList } from "../../components/organisms/SettingList";
import { ProfileSettingsTemplate } from "../../components/templates/ProfileSettingsTemplate";
import { profileTokens } from "../../components/theme/profileTokens";

const showNotImplemented = (section: string) =>
  Alert.alert(section, "Esta acción todavía no está conectada.");

export default function ProfileScreen() {
  return (
    <ProfileSettingsTemplate
      footer={
        <BottomNavigation
          onHomePress={() => showNotImplemented("Inicio")}
          onCalendarPress={() => showNotImplemented("Calendario")}
        />
      }
    >
      <View style={styles.profileHeader}>
        <ProfileHeaderCard
          onNotificationsPress={() => showNotImplemented("Notificaciones")}
        />
      </View>
      <View style={styles.accountCard}>
        <AccountSettingCard
          onPress={() => showNotImplemented("Account setting")}
        />
      </View>
      <SettingsList
        onLanguagePress={() => showNotImplemented("Language")}
        onFeedbackPress={() => showNotImplemented("Feedback")}
        onRatePress={() => showNotImplemented("Rate us")}
        onUpdatePress={() => showNotImplemented("New Version")}
      />
      <View style={styles.logout}>
        <PrimaryButton
          title="Logout"
          onPress={() =>
            Alert.alert("Logout", "¿Deseas cerrar sesión?", [
              { text: "Cancelar", style: "cancel" },
              { text: "Logout", style: "destructive" },
            ])
          }
        />
      </View>
    </ProfileSettingsTemplate>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    marginBottom: 40,
  },
  accountCard: {
    marginBottom: profileTokens.spacing.cardGap,
  },
  logout: {
    alignItems: "center",
    marginTop: 40,
  },
});
