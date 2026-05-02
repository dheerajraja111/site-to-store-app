import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchOrders } from "./api/getOrders";
import { Search, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { cn } from "../../lib/utils";

export default function OrderList() {
  // --- 1. FILTER STATES ---
  const [searchParams, setSearchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const limit = 5; // Ek page par 5 items dikhayenge
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState(
    searchParams.get("status") || "",
  );
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // --- 2. TANSTACK QUERY MAGIC ---
  // Whenever there is any state change (page, searchTerm) in QueryKey, TanStack will automatically make API call
  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "orders",
      page,
      limit,
      statusFilter,
      searchTerm,
      sortBy,
      sortOrder,
      startDate,
      endDate,
    ],
    queryFn: () =>
      fetchOrders({
        page,
        limit,
        status: statusFilter,
        customerName: searchTerm,
        sortBy,
        sortOrder,
        startDate,
        endDate,
      }),
    placeholderData: keepPreviousData, // Whenever a new page is loading, keep the previous data visible to prevent screen flicker
  });

  // Calculate total pages for pagination
  const totalPages = data ? Math.ceil(data.totalCount / limit) : 0;

  // --- 3. UI HELPERS ---
  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-700";
      case "In Transit":
        return "bg-orange-100 text-orange-700";
      case "Ready for Pickup":
        return "bg-green-100 text-green-700";
      case "Exception":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleStatusChange = (newStatus: string) => {
    setStatusFilter(newStatus);
    setPage(1);

    // URL update logic
    if (newStatus) {
      searchParams.set("status", newStatus);
    } else {
      searchParams.delete("status"); // Agar 'All Statuses' select kiya toh URL se hata do
    }
    setSearchParams(searchParams);
  };

  const handleFilterChange = () => setPage(1);

  return (
    <div className="p-6 flex flex-col h-full space-y-6">
      {/* HEADER SECTION */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
        <p className="text-sm text-gray-500 mt-1">
          Server-side filtering, sorting, and pagination in action.
        </p>
      </div>

      {/* FILTER CONTROLS BAR (The Control Center) */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex flex-wrap gap-4 items-end">
        {/* Search */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Customer Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search customer..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                handleFilterChange();
              }}
            />
          </div>
        </div>

        {/* Status Dropdown */}
        <div className="w-48">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
            value={statusFilter}
            onChange={(e) => handleStatusChange(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="New">New</option>
            <option value="In Transit">In Transit</option>
            <option value="Ready for Pickup">Ready for Pickup</option>
            <option value="Exception">Exception</option>
          </select>
        </div>

        {/* Date Range */}
        <div className="flex items-center gap-2">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              From Date
            </label>
            <input
              type="date"
              className="block w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                handleFilterChange();
              }}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              To Date
            </label>
            <input
              type="date"
              className="block w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                handleFilterChange();
              }}
            />
          </div>
        </div>

        {/* Sort By */}
        <div className="w-48">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Sort By
          </label>
          <select
            className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md text-sm"
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [valSort, valOrder] = e.target.value.split("-");
              setSortBy(valSort);
              setSortOrder(valOrder as "asc" | "desc");
              handleFilterChange();
            }}
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="customerName-asc">Customer A-Z</option>
          </select>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-gray-500 animate-pulse"
                  >
                    Fetching orders...
                  </td>
                </tr>
              ) : isError ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-red-500"
                  >
                    Error loading data
                  </td>
                </tr>
              ) : data?.data.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No orders found with current filters.
                  </td>
                </tr>
              ) : (
                data?.data.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50 cursor-pointer"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {order.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {order.customerName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span
                        className={cn(
                          "px-2.5 py-1 rounded-full text-xs font-semibold",
                          getStatusColor(order.status),
                        )}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION CONTROLS */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing Page <span className="font-medium">{page}</span> of{" "}
            <span className="font-medium">{totalPages || 1}</span> (Total:{" "}
            {data?.totalCount || 0} orders)
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((old) => Math.max(old - 1, 1))}
              disabled={page === 1}
              className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm font-medium rounded bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            <button
              onClick={() =>
                setPage((old) => (old < totalPages ? old + 1 : old))
              }
              disabled={page >= totalPages}
              className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 text-sm font-medium rounded bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
