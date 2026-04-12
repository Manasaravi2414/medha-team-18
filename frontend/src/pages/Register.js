import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";
import FormCard from "../components/FormCard";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  // ✅ THIS WAS MISSING
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <FormCard
      title="Create Account"
      footer={
        <p>
          Already have account? <Link to="/login">Login</Link>
        </p>
      }
    >
      {/* ✅ USING handleSubmit HERE */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Full Name"
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />

        <input
          placeholder="Email"
          onChange={(e)=>setForm({...form,email:e.target.value})}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setForm({...form,password:e.target.value})}
        />

        <button>Register</button>
      </form>
    </FormCard>
  );
}

export default Register;