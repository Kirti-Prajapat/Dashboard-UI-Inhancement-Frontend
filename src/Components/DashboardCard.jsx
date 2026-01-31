import React from "react";

const DashboardCard = ({ title, count, icon: Icon, color, bg }) => (
  <div className={`bg-white border-l-4 ${color} rounded-xl shadow-md p-6 
    hover:shadow-xl transition-all duration-300 flex items-center gap-4`}
  >
    <div className={`p-3 rounded-full ${bg}`}>
      <Icon className="w-6 h-6 text-gray-700" />
    </div>

    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-3xl font-bold text-gray-800">
        {count ?? 0}
      </h2>
    </div>
  </div>
);


export default DashboardCard;
