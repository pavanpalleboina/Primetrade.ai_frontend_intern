import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './index.css'

const UpdateTask = () => {
  const [email, setEmail] = useState(localStorage.getItem("email") ? localStorage.getItem("email") : '');
  const [status, setStatus] = useState(localStorage.getItem("status") ? localStorage.getItem("status") : '');
  const navigate = useNavigate();

  const update = async () => {
    const res = await axios.put(`http://localhost:8000/api/tasks/update`, {email, status});
    if (res.data.message === "updated successfully") {
     navigate("/dashboard")
    }
  };

  const onClickUpdate = () => {
    update()
  }
  return (
    <div className="form-container">
    <div className="form">
      <img className="company-logo" src="https://i.postimg.cc/NFJ35cxM/primetrade-ai-logo-removebg-preview.png" alt="companyLogo"/>
      <input
        className="input-field" 
        placeholder="email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        type="email"
      />
      <select className="btn-status-container button" onChange={(e) => setStatus(e.target.value)} value={status}>
        <option value="inprogress">In-Progress</option>
        <option value="completed">Completed</option>
        <option value="yet to start">Yet to start</option>
      </select>
      <button className="button" type="button" onClick={onClickUpdate}>
        Update
      </button>
    </div>
    </div>
  );
};

export default UpdateTask;