import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminDashboard from "./Pages/AdminDashboard";
import EmployeeList from "./Pages/EmployeeList";
import TaskList from "./Pages/TaskList";


function App() {
  return (
 
      <Routes>
        <Route path="/" element={<Navigate to="/admin/dashboard" />} />
        <Route path="/admin/dashboard" element={<AdminDashboard/>} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/tasks" element={<TaskList />} />
      </Routes>

  );
}

export default App;
