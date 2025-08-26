import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: string; // Tailwind color class (optional)
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="flex items-center justify-between p-6 rounded-2xl bg-gray-900 shadow-md hover:shadow-lg transition">
      <div>
        <p className="text-gray-400 text-sm">{title}</p>
        <h3 className="text-2xl font-bold text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-full ${color || "bg-green-600"}`}>
        <Icon className="text-white w-6 h-6" />
      </div>
    </div>
  );
};

export default StatCard;
