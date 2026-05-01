import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Platform
} from "react-native";
import { useTheme } from "../../context/ThemeContext";


const BASE_URL =
  Platform.OS === "web"
    ? "http://51.20.10.157:5000"
    : "http://51.20.10.157:5000";

const fetchUsers = async () => {
  try {
    const res = await fetch(`${BASE_URL}/api/auth/users`);
    return await res.json();
  } catch (err) {
    console.log("Fetch users error:", err);
    return { success: false };
  }
};


const deleteUser = async (userId) => {
  try {
    const res = await fetch(
      `${BASE_URL}/api/auth/delete/${userId}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" }
      }
    );
    return await res.json();
  } catch (err) {
    console.log("Delete user error:", err);
    return { success: false };
  }
};

export default function DeleteUser() {
  const { darkMode } = useTheme();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    const res = await fetchUsers();
    if (res.success) setUsers(res.data || []);
    setLoading(false);
  };

  
  const confirmDelete = (id, name) => {
    if (Platform.OS === "web") {
      const ok = window.confirm(
        `Are you sure you want to delete "${name}"?`
      );
      if (ok) handleDelete(id);
    } else {
      Alert.alert(
        "Delete User",
        `Are you sure you want to delete "${name}"?`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => handleDelete(id)
          }
        ]
      );
    }
  };

  const handleDelete = async (userId) => {
    const res = await deleteUser(userId);

    if (res.success) {
      if (Platform.OS !== "web") {
        Alert.alert("Success", "User deleted successfully");
      }

      // ✅ Instant UI update
      setUsers((prev) => prev.filter((u) => u._id !== userId));
    } else {
      Alert.alert("Failed", res.message || "Delete failed");
    }
  };

  const renderItem = ({ item }) => (
    <View style={[styles.card, darkMode && styles.darkCard]}>
      <View>
        <Text style={[styles.name, darkMode && styles.darkText]}>
          {item.name}
        </Text>
        <Text style={[styles.phone, darkMode && styles.darkSecondary]}>
          📱 {item.phone}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => confirmDelete(item._id, item.name)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, darkMode && styles.darkContainer]}>
      <Text style={[styles.header, darkMode && styles.darkText]}>
        Delete Users
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="red" />
      ) : users.length === 0 ? (
        <Text style={[styles.noUsers, darkMode && styles.darkSecondary]}>
          No users found
        </Text>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FF",
    padding: 20
  },
  darkContainer: { backgroundColor: "#111" },

  header: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 20
  },
  darkText: { color: "#fff" },
  darkSecondary: { color: "#ccc" },

  card: {
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2
  },
  darkCard: { backgroundColor: "#222" },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000"
  },
  phone: {
    fontSize: 15,
    color: "#444"
  },

  deleteBtn: {
    backgroundColor: "#FF3B30",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8
  },
  deleteText: {
    color: "#fff",
    fontWeight: "600"
  },

  noUsers: {
    textAlign: "center",
    marginTop: 150,
    fontSize: 18,
    color: "#777"
  }
});
