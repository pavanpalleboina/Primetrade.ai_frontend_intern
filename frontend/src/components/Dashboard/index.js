import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './index.css'

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate()
  const getTasks = async () => {
    const res = await axios.get("http://localhost:8000/api/tasks/all");
    if (res.data.results) {
      setTasks(res.data.results);
    }
  };

  const deleteTask = async (id) => {
    const res = await axios.delete(`http://localhost:8000/api/tasks/delete/${id}`);
    if (res.data.message === "deleted successfully") {
     getTasks()
    }
  };

  const updateTask = async (email) => {
    const res = await axios.put(`http://localhost:8000/api/tasks/update`, {email, status: 'completed'});
    if (res.data.message === "updated successfully") {
     getTasks() //navigate("/dashboard")
    }
  };

  const addTask = async (body) => {
    const res = await axios.post(`http://localhost:8000/api/tasks/add`, body);
    if (res.data.message === "task is created") {
     getTasks() //navigate("/dashboard")
    }
  };

  useEffect(() => {
    getTasks();
  }, []);


  const handleEdit = (email, status) => {
    localStorage.setItem("email", email)
    localStorage.setItem("status", status)
    navigate('/update', {replace: true})
  }

  const handleDelete = (id) => {
    deleteTask(id)
  }

  const onAdd = () => {
    navigate('/add', {replace: true})
    // const data = {name: "learn react", email: "sumanth@gmail.com", description: "learm fullr react upto 19", status: "yet to start"}
    // addTask(data)
  }

  const onLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <>
      <div className="btn-task-container">
            <h2 className="task-heading">Your tasks: &nbsp;</h2>
            <div className="buttons-container">
              <button type="button" className="button" onClick={onAdd}>Add</button>
              <button type="button" className="button" onClick={onLogout}>Logout</button>
            </div>
      </div>
      <div >
      {tasks.map((task) => (
        <div key={task?.id} className="tasks-container">
            <span className="field"><h1 className="title">Name </h1>{task?.name}</span>{" "}
            <span className="field"><h1 className="title">Gmail</h1> {task?.email}</span> 
            <span className="field"><h1 className="title">Status</h1> {task?.status}</span>
          <div className="buttons-container">
              <button className="button" onClick={() => handleEdit(task.email, task.status)}>Update</button>
              <button className="button" onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        </div>
      ))}
      </div>
    </>
  );
}