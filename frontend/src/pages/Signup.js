import { useState } from "react";
import axios from "../axios";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("/api/auth/signup", form);
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
      <h2 className="text-2xl font-bold">Signup</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-2 w-full"/>
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border p-2 w-full"/>
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} className="border p-2 w-full"/>
      <button className="bg-blue-500 text-white px-4 py-2">Signup</button>
    </form>
  );
};

export default SignupPage;
