import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Shop from "../pages/shop";
import Chitietsanpham from "../pages/Chitietsanpham";
import Login from "../pages/Login";
import Dangki from "../pages/Register";
import Giohang from "../pages/Giohang";
import PrivateRoute from "../components/PrivateRoute";
import Thanhtoan from "../pages/thanhtoan";
import DonHangPage from "../pages/donhang";
import Service from "../pages/Service";
import Contact from "../pages/Contact";
import AdminLayout from "../pages/AdminLayout";
import AdminDashboard from "../pages/AdminDashboard";
import AdminAccountManager from "../pages/AdminAccountManager";
import CustomerManager from "../pages/CustomerManager";
import OrderManager from "../pages/OrderManager";
import ProductManager from "../pages/ProductManager";
import AdminStockManager from "../pages/AdminStockManager";
import RevenueDashboard from "../pages/RevenueDashboard";
function AppRoutes() {
    return (
        <Routes>
            {/* <Routes> là nơi bạn khai báo tập hợp các đường dẫn (routes) trong ứng dụng */}
            <Route path="/" element={<Home />} />
            {/* ví dụ: path="/" → Khi người dùng truy cập vào trang chủ (http://localhost:3000/), component Home sẽ được render */}
            <Route path="/shop" element={<Shop />} />
            <Route path="/sanpham/:id" element={<Chitietsanpham />} />
            <Route path="/dangnhap" element={< Login />} />
            <Route path="/dangki" element={< Dangki />} />
            <Route path="/giohang" element={<PrivateRoute><Giohang /></PrivateRoute>} />
            <Route path="/thanhtoan" element={<PrivateRoute><Thanhtoan /></PrivateRoute>} />
            <Route path="/donhang" element={<PrivateRoute><DonHangPage /></PrivateRoute>} />
            <Route path="/service" element={<Service />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<PrivateRoute><AdminLayout /></PrivateRoute>}>
                <Route index element={<AdminDashboard />} />
                <Route path="accounts" element={<AdminAccountManager />} />
                <Route path="customers" element={<CustomerManager />} />
                <Route path="orders" element={<OrderManager />} />
                <Route path="revenue" element={<RevenueDashboard />} />
                <Route path="products" element={<ProductManager />} />
                <Route path="stocks" element={<AdminStockManager />} />
            </Route>
        </Routes>
    )
}
export default AppRoutes