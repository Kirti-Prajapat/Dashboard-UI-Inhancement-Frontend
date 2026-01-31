import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Users,
  ClipboardList,
  Clock,
  CheckCircle
} from "lucide-react";

const DashboardCard = ({ title, count, icon: Icon, color, onClick }) => (
  <div
    onClick={onClick}
    className={`cursor-pointer bg-white border-l-4 ${color} rounded-2xl shadow-md p-8 
    hover:shadow-2xl transition-all duration-300 flex items-center gap-6`}
  >
    <div className={`p-4 rounded-full ${color} bg-opacity-10`}>
      <Icon className={`${color.replace("border", "text")} w-8 h-8`} />
    </div>

    <div>
      <p className="text-gray-500 text-base mb-1">{title}</p>
      <h2 className="text-4xl font-bold text-gray-800">
        {count ?? 0}
      </h2>
    </div>
  </div>
);


const Dashboard = () => {
  const [data, setData] = useState({});
  const navigate = useNavigate();


  useEffect(() => {
    axios
      .get("https://dashboard-ui-inhancement-backend.onrender.com/api/dashboard")
      .then(res => setData(res.data))
      .catch(err => console.log("API Error:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      {/* Center Heading */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-gray-500 mt-2">
          Overview of employees and tasks
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <DashboardCard
          title="Total Employees"
          count={data.totalEmployees}
          icon={Users}
          color="border-blue-500"
          onClick={() => navigate("/employees")}
        />

        <DashboardCard
          title="Total Tasks"
          count={data.totalTasks}
          icon={ClipboardList}
          color="border-purple-500"
          onClick={() => navigate("/tasks")}
        />

        <DashboardCard
          title="Pending Tasks"
          count={data.pendingTasks}
          icon={Clock}
          color="border-yellow-500"
          onClick={() => navigate("/tasks?status=pending")}
        />

        <DashboardCard
          title="Completed Tasks"
          count={data.completedTasks}
          icon={CheckCircle}
          color="border-green-500"
            onClick={() => navigate("/tasks?status=completed")}
        />
      </div>
    </div>
  );
};

export default Dashboard;
