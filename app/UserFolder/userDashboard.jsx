import { useRouter } from "expo-router";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useTheme } from "../../context/ThemeContext";

const UserDashboard = () => {
  const router = useRouter();
  const { darkMode } = useTheme();

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        darkMode && styles.darkBackground,
      ]}
    >
      <Text style={[styles.title, darkMode && styles.darkTitle]}>
        Welcome, User 👋
      </Text>

      <Text style={[styles.subtitle, darkMode && styles.darkSubtitle]}>
        Your personal dashboard
      </Text>

      <View style={styles.section}>
        <TouchableOpacity
          style={[styles.card, darkMode && styles.darkCard]}
          onPress={() => router.push("/UserFolder/startCamera")}
        >
          <Text style={[styles.cardTitle, darkMode && styles.darkText]}>
            Start Face Recognition
          </Text>
          <Text style={[styles.cardDesc, darkMode && styles.darkSubtitle]}>
            Scan your face in real-time
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, darkMode && styles.darkCard]}
          onPress={() => router.push("/UserFolder/viewActivity")}
        >
          <Text style={[styles.cardTitle, darkMode && styles.darkText]}>
            View Recent Activity
          </Text>
          <Text style={[styles.cardDesc, darkMode && styles.darkSubtitle]}>
            Check your recognition logs
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, darkMode && styles.darkCard]}
          onPress={() => router.push("/UserFolder/UserSetting")}
        >
          <Text style={[styles.cardTitle, darkMode && styles.darkText]}>
            Settings
          </Text>
          <Text style={[styles.cardDesc, darkMode && styles.darkSubtitle]}>
            Manage your app preferences
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default UserDashboard;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#F8FAFF",
  },
  darkBackground: {
    backgroundColor: "#111",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 4,
    color: "#000",
  },
  darkText: {
    color: "#4d9aff"
  },

  darkTitle: {
    color: "#ffff"
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    color: "#666",
    marginBottom: 40,
    marginRight:35
  },
  darkSubtitle: {
    color: "#bbb",
  },

  section: {
    width: "100%",
    gap: 28,
    marginTop:20
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 18,
    elevation: 3,
  },
  darkCard: {
    backgroundColor: "#1c1c1c",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0066FF",
  },
  cardDesc: {
    fontSize: 14,
    marginTop: 6,
    color: "#444",
  },
});
