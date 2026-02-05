


import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const validate = () => {
    const {
      name,
      age,
      phone,
      email,
      address,
      pincode,
      password,
      confirmPassword,
    } = form;

    if (
      !name ||
      !age ||
      !phone ||
      !email ||
      !address ||
      !pincode ||
      !password ||
      !confirmPassword
    ) {
      return "All fields are required";
    }

    if (!/^[A-Za-z ]{3,}$/.test(name)) {
      return "Name must contain only letters and at least 3 characters";
    }

    if (age < 18 || age > 100) {
      return "Age must be between 18 and 100";
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return "Phone number must be 10 digits";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Invalid email format";
    }

    if (!/^\d{6}$/.test(pincode)) {
      return "Pincode must be 6 digits";
    }

    if (password.length < 6) {
      return "Password must be at least 6 characters";
    }

    if (password !== confirmPassword) {
      return "Passwords do not match";
    }

    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    const existingUser = JSON.parse(localStorage.getItem("user"));
    if (
      existingUser &&
      (existingUser.email === form.email ||
        existingUser.phone === form.phone)
    ) {
      setError("User already registered with this email or phone");
      return;
    }

    const { confirmPassword, ...userData } = form;
    localStorage.setItem("user", JSON.stringify(userData));

    navigate("/login", {
      state: { email: form.email, phone: form.phone },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">Register</h2>

        {error && (
          <p className="text-red-500 mb-3 font-medium">{error}</p>
        )}

        <input
          name="name"
          placeholder="Full Name"
          className="input"
          onChange={handleChange}
        />

        <input
          name="age"
          type="number"
          placeholder="Age"
          className="input"
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          className="input"
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="input"
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Address"
          className="input"
          onChange={handleChange}
        />

        <input
          name="pincode"
          placeholder="Pincode"
          className="input"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="input"
          onChange={handleChange}
        />

        <input
          name="confirmPassword"
          type="password"
          placeholder="Re-enter Password"
          className="input"
          onChange={handleChange}
        />

        
        <button className="btn mt-2">Register</button>

        
        <p className="text-center mt-4 text-sm">
          Already registered?{" "}
          <span
            className="text-blue-600 cursor-pointer font-medium hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}








