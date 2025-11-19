import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from './components/Register'
import Dashboard from "./components/Dashboard";
import Profile from "./components/Profile";
import AddTask from "./components/AddTask";
import UpdateTask from "./components/UpdateTask";

const ProtectedRoute = ({ children }) =>
  localStorage.getItem('token') ? children : <Navigate to="/login" />;

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>} />
      <Route path="/add" element={<ProtectedRoute><AddTask/></ProtectedRoute>} />
      <Route path="/update" element={<ProtectedRoute><UpdateTask/></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login"/>} />
    </Routes>
  );
}
export default App;