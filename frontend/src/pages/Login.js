import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";
import FormCard from "../components/FormCard";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
  setError(
    err.response?.data?.message ||
    err.message ||
    "Server is not responding"
  );
}
  };

  return (
    <FormCard
      title="Welcome Back"
      footer={
        <p>
          New user? <Link to="/register">Register</Link>
        </p>
      }
    >
      {error && (
  <p style={{
    color: "#ff4d4f",
    background: "#ffecec",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
    textAlign: "center"
  }}>
    {error}
  </p>
)}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          onChange={(e)=>setForm({...form,email:e.target.value})}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setForm({...form,password:e.target.value})}
        />

        <button>Login</button>
      </form>
    </FormCard>
  );
}

export default Login;