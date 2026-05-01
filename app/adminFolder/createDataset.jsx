import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { addToMockDataset } from "../../backendApi/mockApi";
import { useTheme } from "../../context/ThemeContext"; 

export default function CreateDataset() {
  const { darkMode } = useTheme(); 

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const pickImages = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Required", "Please allow gallery access!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      const selected = result.assets.map((item, index) => ({
        id: Date.now() + index,
        uri: item.uri,
        name: item.fileName || `Image_${index + 1}`,
      }));
      setImages(selected);
    }
  };

  const uploadDataset = async () => {
    if (images.length === 0) {
      Alert.alert("No Images", "Please select at least one image!");
      return;
    }

    setLoading(true);
    try {
      const updated = await addToMockDataset(images);
      Alert.alert("Success", "Dataset uploaded successfully!");
      setImages([]);
    } catch {
      Alert.alert("Error", "Failed to upload dataset!");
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
        Create Dataset
      </Text>
      <Text style={[styles.subtitle, darkMode && styles.darkText]}>
        Upload and manage face images for recognition
      </Text>

      <View style={[styles.uploadCard, darkMode && styles.darkCard]}>
        <View style={[styles.dottedBox, darkMode && styles.darkBorder]}>
          <Text style={[styles.dragText, darkMode && styles.darkText]}>
            Drag & drop images here or
          </Text>

          <TouchableOpacity style={styles.selectButton} onPress={pickImages}>
            <Text style={styles.selectButtonText}>
              Select Folder of Images
            </Text>
          </TouchableOpacity>
        </View>

        {images.length > 0 && (
          <>
            <Text style={[styles.previewTitle, darkMode && styles.darkText]}>
              Preview
            </Text>

            <View style={styles.previewRow}>
              {images.map((img) => (
                <View key={img.id} style={styles.faceCard}>
                  <Image source={{ uri: img.uri }} style={styles.faceImage} />
                  <Text style={[styles.faceName, darkMode && styles.darkText]}>
                    {img.name}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}

        <TouchableOpacity
          style={[styles.uploadButton, loading && { backgroundColor: "#999" }]}
          onPress={!loading ? uploadDataset : null}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.uploadButtonText}>Upload Dataset</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingVertical: 40,
    backgroundColor: "#f7f9ff",
  },
  darkContainer: { backgroundColor: "#111" },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 6,
    color: "#000",
    marginTop:30
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    marginBottom: 25,
    textAlign: "center",
  },
  uploadCard: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    elevation: 5,
    marginTop:30
  },
  darkCard: { backgroundColor: "#222" },

  dottedBox: {
    borderWidth: 2,
    borderColor: "#cbd5e1",
    borderStyle: "dashed",
    borderRadius: 12,
    paddingVertical: 30,
    alignItems: "center",
    marginBottom: 20,
  },
  darkBorder: { borderColor: "#666" },

  dragText: { fontSize: 15, color: "#555" },
  darkText: { color: "#e6e6e6" },

  selectButton: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  selectButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },

  previewTitle: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 10,
    color: "#111",
  },
  previewRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
  },
  faceCard: {
    alignItems: "center",
    width: "30%",
    marginBottom: 10,
  },
  faceImage: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginBottom: 5,
  },
  faceName: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333",
  },

  uploadButton: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 25,
  },
  uploadButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
