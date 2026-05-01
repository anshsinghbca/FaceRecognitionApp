
const AUTH_URL = "http://51.20.10.157:5000/api/auth";


const ACTIVITY_URL = "http://51.20.10.157:5000/api/activity";


const MOCK_URL = "http://51.20.10.157:5000/api/mock";




const postData = async (url, body) => {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    return { success: false, message: "Network error" };
  }
};



export const signupUser = async (name, phone, password) => {
  return await postData(`${AUTH_URL}/signup`, { name, phone, password });
};

export const loginUser = async (phone, password) => {
  return await postData(`${AUTH_URL}/login`, { phone, password });
};




export const sendOtp = async (phone) => {
  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  console.log(`📲 Mock OTP for ${phone}: ${otp}`);
  return { success: true, message: "OTP sent (mock)", otp };
};

export const verifyOtp = async () => {
  return { success: true, message: "OTP verified (mock)" };
};

export const resendOtp = async (phone) => {
  console.log("Resending OTP to:", phone);
  return { success: true, message: "OTP sent again!" };
};




export const getRecognitionLogs = async () => {
  try {
    const response = await fetch(`${ACTIVITY_URL}/logs`);
    const data = await response.json();
    return data.data; 
  } catch (error) {
    console.error("Error fetching logs:", error);
    return [];
  }
};


export const saveRecognitionLog = async (name, confidence, timestamp) => {
  return await postData(`${ACTIVITY_URL}/log`, {
    name,
    confidence,
    timestamp,
  });
};


export const clearRecognitionLogs = async () => {
  try {
    const response = await fetch(`${ACTIVITY_URL}/logs`, {
      method: "DELETE",
    });
    return await response.json();
  } catch (error) {
    console.error("Error clearing logs:", error);
    return { success: false };
  }
};





export const getMockDataset = async () => {
  try {
    const response = await fetch(`${MOCK_URL}/dataset`);
    return await response.json();
  } catch (error) {
    console.error("Dataset fetch error:", error);
    return { success: false };
  }
};


export const addToMockDataset = async (face) => {
  return await postData(`${MOCK_URL}/add`, face);
};
