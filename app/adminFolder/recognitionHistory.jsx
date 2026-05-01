import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { useTheme } from "../../context/ThemeContext"; 

export default function RecentHistory() {
  const { darkMode } = useTheme();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const response = await fetch("http://51.20.10.157:5000/api/activity/logs");
      const data = await response.json();
      if (data.success) setLogs(data.data);
      else setLogs([]);
    } catch (error) {
      console.log("Error:", error);
    }
    setLoading(false);
  };

  const groupByDate = () => {
    const groups = {};
    logs.forEach((log) => {
      const date = new Date(log.createdAt).toDateString();
      if (!groups[date]) groups[date] = [];
      groups[date].push(log);
    });
    return groups;
  };

  const groupedLogs = groupByDate();

  return (
    <ScrollView style={[styles.container, darkMode && styles.darkContainer]}>
      <Text style={[styles.header, darkMode && styles.darkText]}>Recent Recognition History</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#0066FF" />
      ) : logs.length === 0 ? (
        <Text style={[styles.noLogs, darkMode && styles.darkTextMuted]}>No recent logs found</Text>
      ) : (
        Object.keys(groupedLogs).map((date, index) => (
          <View key={index} style={styles.section}>
            <Text style={[styles.sectionTitle, darkMode && styles.darkHighlight]}>{date}</Text>

            {groupedLogs[date].map((log) => (
              <View key={log._id} style={[styles.card, darkMode && styles.darkCard]}>
                <Text style={[styles.name, darkMode && styles.darkText]}>{log.name}</Text>
                <Text style={[darkMode && styles.darkTextMuted]}>
                  Confidence: {(log.confidence * 100).toFixed(1)}%
                </Text>
                <Text style={[darkMode && styles.darkTextMuted]}>
                  {new Date(log.createdAt).toLocaleString()}
                </Text>
              </View>
            ))}
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F7FF", padding: 20 },
  darkContainer: { backgroundColor: "#111" },

  header: { fontSize: 22, fontWeight: "700", textAlign: "center", marginBottom: 20, marginTop: 30 },
  darkText: { color: "#fff" },
  darkTextMuted: { color: "#bbb" },

  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#0066FF", marginBottom:10,marginTop:15 },
  darkHighlight: { color: "#3399FF" },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    elevation: 3,
    marginBottom:3,
  },
  darkCard: { backgroundColor: "#222" },

  name: { fontSize: 17, fontWeight: "600" },
  noLogs: { textAlign: "center", marginTop: 50, color: "#666", fontSize: 16 },
});
