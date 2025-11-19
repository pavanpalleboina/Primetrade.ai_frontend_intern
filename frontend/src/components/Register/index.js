import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import './index.css'

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState('')
  const [error, setError] = useState("")
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try{
      const res = await axios.post("http://localhost:8000/api/auth/signup", { name, email, password, address });
      setError("")
      if (res.data.message === 'User registered'){
        navigate("/login", {replace: true})
      }
    }catch(e) {
      console.log(e.response.data)
      if (e.status === 500){
        setError(e.response.data.error)
      }
    }
  };

  return (
    <div className="form-container">
    <form onSubmit={handleSubmit} className="form">
       <img className="company-logo" src="https://i.postimg.cc/NFJ35cxM/primetrade-ai-logo-removebg-preview.png" alt="companyLogo"/>
      <input className="input-field" placeholder="Name" onChange={e => setName(e.target.value)} required />
      <input className="input-field" placeholder="Email" onChange={e => setEmail(e.target.value)} required />
      <input className="input-field" type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} required />
      <input className="input-field" type="address" placeholder="address" onChange={e => setAddress(e.target.value)} required />
      <div className="buttons-container">
        <button type="submit" className="button">Register</button>
      </div>
      {error && <p style={{color: 'red'}}>{error}</p>}
    </form>
    </div>
  );
}