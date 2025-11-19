import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./index.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  
const handleLogin= async(e)=> {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/api/auth/login", {
        email,
        password,
      });
      if (res.data) {
        setError("")
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      } else {
        setError(res.data.error);
      }
    } catch (e) {
      console.log(e)
      setError(e.response.data.message);
    }
  }

  const handleClickRegister = (e) => {
    navigate("/register", {replace: true})
  }

  return (
    <div className="form-container">
      <form onSubmit={handleLogin} className="form">
        <img className="company-logo" src="https://i.postimg.cc/NFJ35cxM/primetrade-ai-logo-removebg-preview.png" alt="companyLogo"/>
        <input
          className="input-field"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="input-field"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="buttons-container">
          <button type="submit" className="button">
            Login
          </button>
          <button type="button" className="button" onClick={handleClickRegister}>
            Register
          </button>
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
      
    </div>
  );
}