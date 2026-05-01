import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import { useTheme } from "../../context/ThemeContext"; 

export default function UserManagement() {
  const router = useRouter();
  const { darkMode } = useTheme();

  return (
    <View style={[styles.container, darkMode && styles.darkContainer]}>
      <Text style={[styles.title, darkMode && styles.darkText]}>
        User Management
      </Text>

      <TouchableOpacity
        style={[styles.button, darkMode && styles.darkButton]}
        onPress={() => router.push("adminFolder/viewalluser")}
      >
        <Text style={styles.btnText}>📋 View All Users</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, darkMode && styles.darkButton]}
        onPress={() => router.push("adminFolder/adduser")}
      >
        <Text style={styles.btnText}>👤 Add / Register User</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, darkMode && styles.darkButton]}
        onPress={() => router.push("adminFolder/DeleteUser")}
      >
        <Text style={styles.btnText}>🗑 Delete User</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFF",
  },
  darkContainer: {
    backgroundColor: "#111",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 50,
    color: "#000",
  },
  darkText: {
    color: "#fff",
  },
  button: {
    backgroundColor: "#0066FF",
    padding: 20,
    borderRadius: 12,
    width: "100%",
    marginBottom: 30,
    alignItems: "center",
  },
  darkButton: {
   backgroundColor: "#0066FF",
  },
  btnText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
});
