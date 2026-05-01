import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { verifyOtp, signupUser, resendOtp } from "../../backendApi/mockApi";

const OTPVerification = () => {
  const router = useRouter();
  const { name, phone, password } = useLocalSearchParams();

  const [otpDigits, setOtpDigits] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);

  const inputRefs = useRef([]);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (text, index) => {
    const newOtp = [...otpDigits];
    newOtp[index] = text;
    setOtpDigits(newOtp);

    if (text && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleVerify = async () => {
    const enteredOtp = otpDigits.join("");
    if (enteredOtp.length < 4) {
      Alert.alert("Error", "Please enter all 4 digits");
      return;
    }

    const res = await verifyOtp(phone, enteredOtp);
    if (res.success) {
      await signupUser(name, phone, password);
      Alert.alert("Success", "Signup completed successfully");
      router.push("UserFolder/login");
    } else {
      Alert.alert("Error", res.message);
      
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;

    setLoading(true);
    const res = await resendOtp(phone);
    setLoading(false);

    if (res.success) {
      Alert.alert("Success", "OTP resent successfully");
      setOtpDigits(["", "", "", ""]);
      setTimer(30);
      inputRefs.current[0].focus();
    } else {
      Alert.alert("Error", "Failed to resend OTP");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>OTP Verification</Text>
      <Text style={styles.subtitle}>Enter the 4-digit OTP sent to your phone</Text>

      <View style={styles.inputContainer}>
        {otpDigits.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputRefs.current[index] = ref)}
            style={styles.input}
            keyboardType="numeric"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
        <Text style={styles.verifyText}>Verify OTP</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleResend}
        disabled={timer > 0 || loading}
      >
        <Text style={[styles.resendText, timer > 0 && { opacity: 0.5 }]}>
          {timer > 0 ? `Resend OTP in ${timer}s` : "Didn't receive the code? Resend OTP"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("UserFolder/sign_up")}
      >
        <Text style={styles.backText}>Go Back</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

export default OTPVerification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7ff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 30,
  },
  input: {
    width: 55,
    height: 55,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#4a90e2",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
  },
  verifyButton: {
    width: "100%",
    height: 50,
    backgroundColor: "#4a90e2",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  verifyText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  resendText: {
    color: "#4a90e2",
    fontSize: 15,
    marginBottom: 20,
  },
  backButton: {
    paddingVertical: 8,
  },
  backText: {
    color: "#444",
    fontSize: 15,
  },
});