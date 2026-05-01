import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  ActivityIndicator 
} from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../../context/ThemeContext"; // Dark Mode Context

// 👉 Fetch all users
const fetchUsers = async () => {
  try {
    const response = await fetch("http://51.20.10.157:5000/api/auth/users");
    return await response.json();
  } catch (error) {
    console.log("Fetch users error:", error);
    return { success: false };
  }
};

export default function ViewUsers() {
  const router = useRouter();
  const { darkMode } = useTheme(); // Using theme
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    const res = await fetchUsers();
    if (res.success) setUsers(res.data);
    setLoading(false);
  };

  const renderItem = ({ item }) => (
    <View style={[styles.card, darkMode && styles.darkCard]}>
      <Text style={[styles.name, darkMode && styles.darkText]}>
        {item.name}
      </Text>
      <Text style={[styles.phone, darkMode && styles.darkText]}>
        📱 {item.phone}
      </Text>
      <Text style={[styles.password, darkMode && styles.darkText]}>
        🔐 Password: {item.password}
      </Text>
      <Text style={[styles.date, darkMode && styles.darkTextMuted]}>
        📅 Joined: {new Date(item.createdAt).toLocaleString()}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, darkMode && styles.darkContainer]}>
      <Text style={[styles.header, darkMode && styles.darkText]}>
        All Registered Users
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#0066FF" />
      ) : users.length === 0 ? (
        <Text style={[styles.noUsers, darkMode && styles.darkTextMuted]}>
          No users found
        </Text>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 50 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F7FF", padding: 20 },
  darkContainer: {
    backgroundColor: "#111",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
    color: "#222",
    marginTop: 30,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },
  darkCard: {
    backgroundColor: "#222",
  },
  name: { fontSize: 18, fontWeight: "700", color: "#000" },
  phone: { fontSize: 16, color: "#444", marginTop: 4 },
  password: { fontSize: 16, color: "#666", marginTop: 4 },
  date: { fontSize: 14, color: "#777", marginTop: 6 },
  darkText: {
    color: "#fff",
  },
  darkTextMuted: {
    color: "#aaa",
  },
  noUsers: {
    textAlign: "center",
    marginTop: 200,
    color: "#777",
    fontSize: 18,
  },
});
