import React, { useState } from 'react';
import { useRouter } from "expo-router";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { adminLogin } from "../../backendApi/adminApi";  
import { Ionicons } from "@expo/vector-icons"; 

export default function Adminlogin() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true); 

  const handleAdminLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please enter both username and password");
      return;
    }

    const res = await adminLogin(username.trim(), password.trim());

    if (res.success) {
      Alert.alert("Success", "Admin Login Successful");
      router.push("/adminFolder/adminDashboard");
    } else {
      Alert.alert("Login Failed", res.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Admin Username"
        placeholderTextColor="#888"
        value={username}
        onChangeText={setUsername}
      />

    
      <View style={{ width: "100%", position: "relative" }}>
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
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
            color="gray"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleAdminLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.signupText}>Forgot Password?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e1e3daff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginBottom: 30
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 50,
    color: '#000',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#4a90e2',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  signupText: {
    marginTop: 20,
    color: '#4a90e2',
    cursor:"pointer"
  },
});
