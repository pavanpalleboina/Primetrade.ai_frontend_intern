import { useState, useEffect } from "react";
import axios from "axios";

export default function Profile() {
  const [profile,setProfile]=useState(''), token=localStorage.getItem('token');
  useEffect(()=>{axios.get('/api/profile',{headers:{Authorization:`Bearer ${token}`}}).then(r=>setProfile(r.data.profile));},[]);
  function handleSave(){axios.put('/api/profile',{profile},{headers:{Authorization:`Bearer ${token}`}});}
  return (
    <div>
      <textarea value={profile} onChange={e=>setProfile(e.target.value)} />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}