import React, { useEffect, useState } from "react";
import axios from "axios";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get("https://dashboard-ui-inhancement-backend.onrender.com/api/employees")
      .then(res => setEmployees(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Employees</h1>

      <div className="bg-white rounded-xl shadow p-4">
        {employees.map((emp, i) => (
          <p key={emp._id} className="border-b py-2">
            {i + 1}. {emp.name}
          </p>
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;
