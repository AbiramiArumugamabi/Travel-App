import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8081/api/auth/register",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data === "REGISTER_SUCCESS") {
        alert("✅ Registration Successful");
        localStorage.setItem("user", email);
        navigate("/Booking");
      } else {
        alert(res.data);
      }

    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data);
      } else {
        alert("❌ Backend not running or CORS issue");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>Register</h2>
      <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", fontSize: "14px" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "10px", fontSize: "14px" }}
        />
        <button type="submit" disabled={loading} style={{ padding: "12px", fontSize: "16px", backgroundColor: "black", color: "white", border: "none", cursor: "pointer" }}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}

export default Register;
