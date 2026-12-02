import { useState } from "react";
import "../style/Register.css";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

function Register({ setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmpassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !password || !email || !confirmpassword) {
      alert("please fill all the details");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("check your email");
      return;
    }
    if (password.length < 8) {
      alert("password must be at least 8 characters.");
      return;
    }
    if (password !== confirmpassword) {
      alert("passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        // Django returns {field: ["message", ...]}
        const messages = Object.values(data).flat().join("\n");
        alert(messages || "Registration failed");
        return;
      }

      alert("Registered successfully! Now please Login");
      navigate("/login");
    } catch (err) {
      alert("Could not reach the server. It may be waking up, so try again in a minute.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-form">
      <form onSubmit={handleRegister}>
        <input
          name="name"
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          name="email"
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          name="password"
          type="password"
          placeholder="Enter Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          name="confirmpassword"
          type="password"
          placeholder="confirm password"
          value={confirmpassword}
          onChange={(e) => setConfirmpassword(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}

export default Register;