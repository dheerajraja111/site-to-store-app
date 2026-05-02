import axios from "axios";

export interface Order {
  id: string;
  date: string;
  customerName: string;
  status: string;
  expectedPickup: string;
}

export interface OrderFilters {
  page: number;
  limit: number;
  status?: string;
  customerName?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  startDate?: string;
  endDate?: string;
}

export const fetchOrders = async (
  filters: OrderFilters,
): Promise<{ data: Order[]; totalCount: number }> => {
  // Stable json-server (0.17.4) parameters
  const params: Record<string, any> = {
    _page: filters.page,
    _limit: filters.limit,
  };

  if (filters.status) params.status = filters.status;
  if (filters.customerName) params.customerName_like = filters.customerName; // "_like" for partial search

  if (filters.sortBy) {
    params._sort = filters.sortBy;
    params._order = filters.sortOrder || "desc";
  }

  if (filters.startDate) params.date_gte = filters.startDate; // Date Greater Than or Equal
  if (filters.endDate) params.date_lte = filters.endDate; // Date Less Than or Equal

  const response = await axios.get("http://localhost:3001/orders", { params });

  const totalCount = parseInt(response.headers["x-total-count"] || "0", 10);

  return { data: response.data, totalCount };
};
