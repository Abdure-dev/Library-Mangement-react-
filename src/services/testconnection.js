import api from "./api";

export async function testBackendConnection() {
  try {
    const response = await api.get("/");
    console.log("✅ Backend response:", response.data);
  } catch (error) {
    console.error("❌ Failed to connect to backend:", error.message);
  }
}
