import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Switch, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useTheme } from "../../context/ThemeContext"; 

export default function AdminSettings() {
  const router = useRouter();
  const { darkMode, setDarkMode } = useTheme();

  const toggleTheme = () => setDarkMode(!darkMode);

  const handleLogout = () => {
    AsyncStorage.removeItem("adminToken");
    router.replace("/adminFolder/adminlogin");
  };

  return (
    <View style={[styles.container, darkMode && styles.darkBackground]}>
      <Text style={[styles.title, darkMode && styles.darkText]}>Settings</Text>

      <View style={[styles.optionRow, darkMode && styles.darkBox]}>
        <Text style={[styles.optionText, darkMode && styles.darkText]}>
          Dark Mode
        </Text>
        <Switch value={darkMode} onValueChange={toggleTheme} />
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FF",
    padding: 20,
  },
  darkBackground: {
    backgroundColor: "#111",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginVertical: 40,
    justifyContent:"center",
    textAlign:"center"
  },
  optionRow: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  optionText: {
    fontSize: 16,
    fontWeight: "600",
  },
  darkBox: {
    backgroundColor: "#222",
  },
  darkText: {
    color: "#fff",
  },
  logoutBtn: {
    backgroundColor: "#ffdddd",
    padding: 15,
    borderRadius: 10,
    marginTop: 40,
  },
  logoutText: {
    color: "red",
    fontWeight: "700",
    textAlign: "center",
  },
});
