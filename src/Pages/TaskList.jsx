import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [params] = useSearchParams();
  const status = params.get("status");

  useEffect(() => {
    let url = "https://dashboard-ui-inhancement-backend.onrender.com/api/tasks";
    if (status) url += `?status=${status}`;

    axios.get(url).then(res => setTasks(res.data));
  }, [status]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">
        {status ? `${status} Tasks` : "All Tasks"}
      </h1>

      <div className="bg-white rounded-xl shadow p-4">
        {tasks.map((task, i) => (
          <p key={task._id} className="border-b py-2">
            {i + 1}. {task.title}
          </p>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
