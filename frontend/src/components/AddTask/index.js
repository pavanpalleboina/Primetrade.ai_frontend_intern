import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './index.css'

const AddTask = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const onAdd = async () => {
    const res = await axios.post(`http://localhost:8000/api/tasks/add`, {
      name,
      email,
      description,
      status,
    });
    if (res.data.message === "task is created") {
      navigate("/dashboard");
    }
  };
  return (
    <div className="form-container">
      <div className="form">
        <img className="company-logo" src="https://i.postimg.cc/NFJ35cxM/primetrade-ai-logo-removebg-preview.png" alt="companyLogo"/>
      <input 
        placeholder="Name"
        className="input-field"
        onChange={(e) => setName(e.target.value)}
        value={name}
        type="text"
      />
      <input 
        placeholder="Email"
        className="input-field"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        type="email"
      />
      <textarea 
        placeholder="Description"
        className="description-box"
        onChange={(e) => setDescription(e.target.value)}
        value={description}
        rows={5}
        cols={100}
      />
      <div className="btn-status-container">
      <select className="button" onChange={(e) => setStatus(e.target.value)} value={status}>
        <option value="Inprogress">In-Progress</option>
        <option value="Completed">Completed</option>
        <option value="Yet to start">Yet to start</option>
      </select>
      <button className="button" type="button" onClick={onAdd}>
        Add
      </button>
      </div>
      </div>
    </div>
  );
};

export default AddTask;