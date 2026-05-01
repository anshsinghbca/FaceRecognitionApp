import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import {
  getMockDataset,
  saveRecognitionLog,
} from "../../backendApi/mockApi";


const hashStringToIndex = (str, max) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h = h & h;
  }
  return Math.abs(h) % max;
};

const recognizeFaceMock = async (imageUri, mockDataset) => {
  await new Promise((r) => setTimeout(r, 1000));

  
  if (!mockDataset || mockDataset.length === 0) {
    return {
      recognized: false,
      name: "Unknown",
      confidence: 0,
      bounding_boxes: [],
      timestamp: new Date().toLocaleString(),
    };
  }

  const idx = hashStringToIndex(
    imageUri || Date.now().toString(),
    mockDataset.length
  );

  const person = mockDataset[idx];
  const seed = hashStringToIndex(imageUri + person.name, 1000);

  const nx = ((seed % 60) + 20) / 100;
  const ny = ((seed % 40) + 20) / 100;
  const nw = 0.22;
  const nh = 0.3;

  const confidence = +(0.82 + (seed % 18) / 100).toFixed(2);

  return {
    recognized: true,
    name: person.name,
    confidence,
    bounding_boxes: [[nx, ny, nw, nh]],
    timestamp: new Date().toLocaleString(),
  };
};



export default function StartCamera() {
  const [facing, setFacing] = useState("front");
  const [permission, requestPermission] = useCameraPermissions();
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [mockDataset, setMockDataset] = useState([]);
  const [recognitionResult, setRecognitionResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const cameraRef = useRef(null);

  
  useEffect(() => {
    const loadDataset = async () => {
      const res = await getMockDataset();
      if (res.success) {
        setMockDataset(res.data);
      } else {
        console.log("Failed to load dataset");
      }
    };
    loadDataset();
  }, []);

  useEffect(() => {
    if (!permission) requestPermission();
  }, []);

  

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Camera permission is required</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.text}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  

  const toggleCameraFacing = () => {
    setFacing((cur) => (cur === "back" ? "front" : "back"));
  };

  const takePicture = async () => {
    if (!cameraRef.current) return;

    const photo = await cameraRef.current.takePictureAsync({ quality: 0.6 });
    setCapturedPhoto(photo.uri);

    setLoading(true);

    const result = await recognizeFaceMock(photo.uri, mockDataset);
    setRecognitionResult(result);

    await saveRecognitionLog(
      result.name,
      result.confidence,
      result.timestamp
    );

    setLoading(false);
  };

  const retakePicture = () => {
    setCapturedPhoto(null);
    setRecognitionResult(null);
  };

  

  const renderBoundingBoxes = (boxes = []) => {
    if (!capturedPhoto) return null;

    const screenW = Dimensions.get("window").width;
    const screenH = Dimensions.get("window").height;

    return boxes.map((b, i) => {
      const [nx, ny, nw, nh] = b;

      return (
        <View
          key={i}
          style={[
            styles.box,
            {
              left: nx * screenW,
              top: ny * screenH,
              width: nw * screenW,
              height: nh * screenH,
            },
          ]}
        >
          <Text style={styles.boxLabel}>
            {recognitionResult?.name} (
            {Math.round(recognitionResult?.confidence * 100)}%)
          </Text>
        </View>
      );
    });
  };

  

  return (
    <View style={styles.container}>
      {!capturedPhoto ? (
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing={facing}
        />
      ) : (
        <Image source={{ uri: capturedPhoto }} style={styles.camera} />
      )}

      
      {capturedPhoto && recognitionResult?.bounding_boxes && (
        <View style={StyleSheet.absoluteFill}>
          {renderBoundingBoxes(recognitionResult.bounding_boxes)}
        </View>
      )}

      {!capturedPhoto ? (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={toggleCameraFacing}
          >
            <Text style={styles.buttonText}>Flip</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.captureButton}
            onPress={takePicture}
            disabled={loading}
          >
            <Text style={styles.captureText}>
              {loading ? "Processing..." : "Capture"}
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.resultContainer}>
          {loading ? (
            <Text style={styles.text}>Recognizing...</Text>
          ) : recognitionResult ? (
            <>
              <Text style={styles.resultTitle}>Recognition Result</Text>
              <Text style={styles.resultText}>
                👤 Name: {recognitionResult.name}
              </Text>
              <Text style={styles.resultText}>
                🎯 Confidence:{" "}
                {Math.round(recognitionResult.confidence * 100)}%
              </Text>
              <Text style={styles.resultText}>
                🕒 {recognitionResult.timestamp}
              </Text>
            </>
          ) : (
            <Text style={styles.text}>No face recognized</Text>
          )}

          <TouchableOpacity
            style={styles.retakeButton}
            onPress={retakePicture}
          >
            <Text style={styles.retakeText}>Retake</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 40,
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  button: {
    backgroundColor: "#fff",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  captureButton: {
    backgroundColor: "#f44336",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 10,
  },
  captureText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  resultContainer: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  resultTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  resultText: {
    color: "#fff",
    fontSize: 16,
  },
  retakeButton: {
    marginTop: 12,
    backgroundColor: "#fff",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retakeText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
  text: {
    color: "#fff",
  },
  box: {
    position: "absolute",
    borderWidth: 2,
    borderColor: "#00ff7f",
  },
  boxLabel: {
    backgroundColor: "rgba(0,0,0,0.6)",
    color: "#00ff7f",
    padding: 4,
    fontSize: 12,
    fontWeight: "700",
  },
});
