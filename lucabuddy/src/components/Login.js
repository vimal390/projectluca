import { useState } from "react";
import "../style/Login.css";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("enter all details");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
       alert(data.detail || "Invalid email or password");
       return;
      }

      // save the tokens for later requests
      if (data.access) localStorage.setItem("access", data.access);
      if (data.refresh) localStorage.setItem("refresh", data.refresh);

      const loggedInUser = {
       ...data.user,
       joinDate: new Date(data.user.date_joined).toLocaleDateString(),
      };
      setUser(loggedInUser);
      localStorage.setItem("activeUser", JSON.stringify(loggedInUser));

      alert("Login Successful");
      navigate("/");
    } catch (err) {
      alert("Could not reach the server. It may be waking up, so try again in a minute.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="box">
      <div className="container">
        <form className="login-form" onSubmit={handleLogin}>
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
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;