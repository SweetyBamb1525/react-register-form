

import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const saved = location.state || {};

  const [emailPhone, setEmailPhone] = useState(saved.email || saved.phone || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    if (!emailPhone || !password) {
      setError("All fields are required");
      return;
    }

    if (
      user &&
      (user.email === emailPhone || user.phone === emailPhone) &&
      user.password === password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/user");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow w-full max-w-md relative"
      >
        {/* Back Arrow */}
        <span
          className="absolute top-4 left-4 text-blue-600 cursor-pointer text-lg"
          onClick={() => navigate(-1)}
        >
          ←
        </span>

        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <input
          className="input"
          placeholder="Email or Phone"
          value={emailPhone}
          onChange={(e) => {
            setEmailPhone(e.target.value);
            setError("");
          }}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
        />

        {/* Login Button */}
        <button className="btn mt-2">Login</button>

        {/* Register link BELOW Login button */}
        <p className="text-center mt-4 text-sm">
          Not registered?{" "}
          <span
            className="text-blue-600 cursor-pointer font-medium hover:underline"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}
