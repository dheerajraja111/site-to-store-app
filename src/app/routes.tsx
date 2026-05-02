import { Route, Routes } from "react-router-dom";
import Dashboard from "../features/dashboard/Dashboard";
import OrderList from "../features/orders/OrderList";
import MainLayout from "../shared/components/layout/MainLayout";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="/orders" element={<OrderList />}></Route>
      </Route>
    </Routes>
  );
}
