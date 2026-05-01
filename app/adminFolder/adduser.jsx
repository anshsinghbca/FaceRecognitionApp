import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons"; 

export default function AddUser() {
  const router = useRouter();
  const { darkMode } = useTheme();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true); 
  const [loading, setLoading] = useState(false);

  const handleCreateUser = async () => {
    if (!name || !phone || !password) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        "http://51.20.10.157:5000/api/auth/admin-create",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, phone, password }),
        }
      );

      const data = await res.json();

      if (data.success) {
        Alert.alert("Success", "User registered successfully");
        router.back();
      } else {
        Alert.alert("Error", data.message || "Failed to create user");
      }
    } catch (error) {
      Alert.alert("Error", "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        darkMode && styles.darkContainer,
      ]}
    >
      <Text style={[styles.title, darkMode && styles.darkText]}>
        Add / Register User
      </Text>

      <Text style={[styles.subtitle, darkMode && styles.darkMuted]}>
        Admin can directly register a new user
      </Text>

      <Text style={[styles.label, darkMode && styles.darkText]}>
        Full Name
      </Text>
      <TextInput
        style={[styles.input, darkMode && styles.darkInput]}
        placeholder="Enter user name"
        placeholderTextColor={darkMode ? "#888" : "#999"}
        value={name}
        onChangeText={setName}
      />

      {/* Phone */}
      <Text style={[styles.label, darkMode && styles.darkText]}>
        Phone Number
      </Text>
      <TextInput
        style={[styles.input, darkMode && styles.darkInput]}
        placeholder="Enter phone number"
        placeholderTextColor={darkMode ? "#888" : "#999"}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />

      
      <Text style={[styles.label, darkMode && styles.darkText]}>
        Password
      </Text>
      <View style={{ position: "relative" }}>
        <TextInput
          style={[styles.input, darkMode && styles.darkInput]}
          placeholder="Create password"
          placeholderTextColor={darkMode ? "#888" : "#999"}
          secureTextEntry={showPassword} 
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity
          onPress={() => setShowPassword(prev => !prev)}
          style={{
            position: "absolute",
            right: 15,
            top: 12,
          }}
        >
          <Ionicons
            name={showPassword ? "eye" : "eye-off"} 
            size={22}
            color={darkMode ? "#AAA" : "gray"}
          />
        </TouchableOpacity>
      </View>

      
      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.7 }]}
        onPress={handleCreateUser}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Creating..." : "Register User"}
        </Text>
      </TouchableOpacity>

      
      <View style={[styles.infoBox, darkMode && styles.darkInfoBox]}>
        <Text style={[styles.infoText, darkMode && styles.darkMuted]}>
          ℹ This user will be created directly by admin without OTP verification.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F4F7FF",
    padding: 20,
    justifyContent: "center",
  },

  darkContainer: {
    backgroundColor: "#0F0F0F",
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    color: "#222",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
    marginBottom: 30,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },

  input: {
    height: 50,
    backgroundColor: "#FFF",
    borderRadius: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#DDD",
    marginBottom: 18,
    fontSize: 15,
    color: "#000",
  },

  darkInput: {
    backgroundColor: "#1E1E1E",
    borderColor: "#333",
    color: "#FFF",
  },

  button: {
    height: 52,
    backgroundColor: "#4A6CF7",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    elevation: 3,
  },

  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },

  infoBox: {
    marginTop: 25,
    backgroundColor: "#E9EDFF",
    padding: 14,
    borderRadius: 10,
  },

  darkInfoBox: {
    backgroundColor: "#1B1B1B",
  },

  infoText: {
    fontSize: 13,
    color: "#444",
    textAlign: "center",
  },

  darkText: {
    color: "#FFF",
  },

  darkMuted: {
    color: "#AAA",
  },
});
