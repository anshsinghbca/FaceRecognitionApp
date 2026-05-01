import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from "react-native";
import { getRecognitionLogs, clearRecognitionLogs } from "../../backendApi/mockApi";
import { useTheme } from "../../context/ThemeContext";

export default function ViewRecentActivity() {
  const { darkMode } = useTheme();
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    const logs = await getRecognitionLogs();
    setActivities(logs || []);
  };

  const deleteItem = async (id) => {
    const updatedList = activities.filter((item) => item._id !== id);
    setActivities(updatedList);
  };

  const renderItem = ({ item }) => {
    const confidencePercent =
      item.confidence ? (item.confidence * 100).toFixed(1) : "0";

    const time =
      item.timestamp?.length > 0 ? item.timestamp : "No timestamp saved";

    return (
      <View style={[styles.card, darkMode && styles.darkCard]}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          }}
          style={styles.image}
        />

        <View style={styles.details}>
          <Text style={[styles.name, darkMode && styles.darkText]}>
            {item.name || "Unknown"}
          </Text>
          <Text style={[styles.info, darkMode && styles.darkInfo]}>
            Confidence: {confidencePercent}%
          </Text>
          <Text style={[styles.info, darkMode && styles.darkInfo]}>
            Time: {time}
          </Text>
        </View>

        {/* Delete Button */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteItem(item._id)}
        >
          <Text style={styles.deleteText}>🗑</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={[styles.container, darkMode && styles.darkBackground]}>
      <Text style={[styles.header, darkMode && styles.darkText]}>
        Recent Recognition Activity
      </Text>

      {activities.length === 0 ? (
        <Text style={[styles.noData, darkMode && styles.darkInfo]}>
          No recent activity yet
        </Text>
      ) : (
        <FlatList
          data={activities}
          keyExtractor={(item) => item._id || Math.random().toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f7ff", padding: 20 },
  darkBackground: { backgroundColor: "#111" },

  header: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
    marginTop: 20,
    color: "#222",
  },
  noData: { textAlign: "center", color: "#777", marginTop: 50 },
  darkText: { color: "#fff" },
  darkInfo: { color: "#ccc" },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    alignItems: "center",
  },
  darkCard: {
    backgroundColor: "#222",
  },

  image: { width: 60, height: 60, borderRadius: 50, marginRight: 15 },
  details: { flex: 1 },
  name: { fontSize: 18, fontWeight: "700", color: "#222" },
  info: { color: "#555", fontSize: 14 },

  deleteButton: {
    backgroundColor: "#ff3333",
    padding: 10,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
});
