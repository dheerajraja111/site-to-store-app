import axios from "axios";

export interface DashboardMetrics {
  newOrders: number;
  inTransit: number;
  readyForPickup: number;
  exceptions: number;
}

export const fetchDashboardMetrics = async (): Promise<DashboardMetrics> => {
  const response = await axios.get("http://localhost:3001/dashboardMetrics");
  return response.data;
};
