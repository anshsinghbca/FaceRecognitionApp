import { Platform } from "react-native";

const BASE_URL =
  Platform.OS === "web"
    ? "http://51.20.10.157:5000"
    : "http://51.20.10.157:5000";

export const adminLogin = async (username, password) => {
  try {
    const response = await fetch(`${BASE_URL}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    return await response.json();
  } catch (error) {
    console.log("Admin login error:", error);
    return { success: false, message: "Network error" };
  }
};
