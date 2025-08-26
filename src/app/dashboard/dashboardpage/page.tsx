import React from "react";
import StatCard from "@/components/ui/admin/StatCard";
import { Calendar, CalendarCheck2, DollarSign, XCircle } from "lucide-react";

const DashboardPage = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <StatCard title="Total Bookings" value="120" icon={Calendar} color="bg-blue-600" />
      <StatCard title="Confirmed" value="95" icon={CalendarCheck2} color="bg-green-600" />
      <StatCard title="Revenue" value="₱150,000" icon={DollarSign} color="bg-yellow-600" />
      <StatCard title="Cancellations" value="5" icon={XCircle} color="bg-red-600" />
    </div>
  );
};

export default DashboardPage;
