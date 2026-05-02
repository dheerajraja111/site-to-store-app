import { useQuery } from "@tanstack/react-query";
import { Package, Truck, CheckCircle, AlertTriangle } from "lucide-react";
import { fetchDashboardMetrics } from "./api/getMetrics";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: [],
    queryFn: fetchDashboardMetrics,
    refetchInterval: 60000, // Refetch every 60 seconds
  });

  if (isLoading) {
    return (
      <div className="p-6 text-gray-500 font-medium animate-pulse">
        Loading operational data...
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="p-6 text-red-500 font-medium">
        Failed to load metrics. Please check network.
      </div>
    );
  }

  const cards = [
    {
      title: "New Orders",
      value: data.newOrders,
      icon: Package,
      color: "text-blue-600",
      bg: "bg-blue-50",
      statusValue: "New",
    },
    {
      title: "In Transit",
      value: data.inTransit,
      icon: Truck,
      color: "text-orange-600",
      bg: "bg-orange-50",
      statusValue: "In Transit",
    },
    {
      title: "Ready for Pickup",
      value: data.readyForPickup,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
      statusValue: "Ready for Pickup",
    },
    {
      title: "Exceptions",
      value: data.exceptions,
      icon: AlertTriangle,
      color: "text-red-600",
      bg: "bg-red-50",
      statusValue: "Exception",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Store Operations</h1>
        <p className="text-sm text-gray-500 mt-1">
          Real-time summary of today's activities.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              onClick={() => navigate(`/orders?status=${card.statusValue}`)}
              className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-4 cursor-pointer hover:shadow-md hover:border-blue-300 transition-all duration-200 transform hover:-translate-y-1"
            >
              <div className={cn("p-3 rounded-lg", card.bg, card.color)}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {card.value}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
