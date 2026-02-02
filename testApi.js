// testApi.js
const axios = require("axios");

async function testRegister() {
  console.log("🔍 Testing API...");
  try {
    const res = await axios.post("http://localhost:5000/api/auth/register", {
      name: "Test User",
      email: "test@example.com",
      password: "123456",
    });
    console.log("✅ Test passed:", res.data);
  } catch (err) {
    console.error("❌ Test failed:", err.response?.data || err.message);
  }
}

testRegister();
