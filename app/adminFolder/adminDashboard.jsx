import { useRouter } from "expo-router";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useTheme } from "../../context/ThemeContext";

const AdminDashboard = () => {
  const router = useRouter();
  const { darkMode } = useTheme(); 

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        darkMode && styles.darkBackground,
      ]}
    >
      <Text style={[styles.title, darkMode && styles.darkText]}>
        Welcome, Admin 👋
      </Text>

      <Text style={[styles.subtitle, darkMode && styles.darkText2]}>
        Dashboard Overview
      </Text>

      <View style={styles.cardContainer}>
        <TouchableOpacity
          style={[styles.card, darkMode && styles.darkCard]}
          onPress={() => router.push("adminFolder/createDataset")}
        >
          <Text style={[styles.cardTitle, darkMode && styles.darkTitle]}>
            Create Dataset
          </Text>
          <Text style={[styles.cardDesc, darkMode && styles.darkDesc]}>
            Upload and manage image folders
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, darkMode && styles.darkCard]}
          onPress={() => router.push("adminFolder/usermanagement")}
        >
          <Text style={[styles.cardTitle, darkMode && styles.darkTitle]}>
            User Management
          </Text>
          <Text style={[styles.cardDesc, darkMode && styles.darkDesc]}>
            View and manage registered users
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, darkMode && styles.darkCard]}
          onPress={() => router.push("adminFolder/recognitionHistory")}
        >
          <Text style={[styles.cardTitle, darkMode && styles.darkTitle]}>
            Recognition Logs History
          </Text>
          <Text style={[styles.cardDesc, darkMode && styles.darkDesc]}>
            See recent recognition history
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, darkMode && styles.darkCard]}
          onPress={() => router.push("adminFolder/adminSetting")}
        >
          <Text style={[styles.cardTitle, darkMode && styles.darkTitle]}>
            Settings
          </Text>
          <Text style={[styles.cardDesc, darkMode && styles.darkDesc]}>
            Change preferences and configurations
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default AdminDashboard;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#F8FAFF",
    alignItems: "center",
  },
  darkBackground: {
    backgroundColor: "#111",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
    marginTop: 50,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
    marginRight:34
  },

  darkText: { color: "#fff" },
  darkText2: { color: "#ddd" },

  cardContainer: {
    width: "100%",
    marginTop: 30,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
    elevation: 3,
    
  },
  darkCard: {
    backgroundColor: "#1c1c1c",
    borderColor: "#444",
    borderWidth: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0066FF",
  },
  darkTitle: { color: "#4d9aff" },

  cardDesc: {
    fontSize: 14,
    color: "#555",
    marginTop: 6,
  },
  darkDesc: { color: "#ccc" },
});
