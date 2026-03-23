import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const pageRoleMap = {
  "/admin": ["Admin"],
  "/admin/accounts": ["Admin"],
  "/admin/customers": ["Admin"],
  "/admin/orders": ["Admin"],
  "/admin/products": ["Admin"],
  "/admin/stocks": ["Admin"],
  "/admin/reports": ["Admin"],
};

const pageVaiTroMap = {
  "/admin/accounts": ["SuperAdmin"],
  "/admin/customers": ["SuperAdmin"],
  "/admin/orders": ["SuperAdmin", "QuanLyDonHang"],
  "/admin/products": ["SuperAdmin", "QuanLySanPham"],
  "/admin/stocks": ["SuperAdmin"],
  "/admin/reports": ["SuperAdmin"],
};

const PrivateRoute = ({ children }) => {
  const { isLogin, role, vaiTro } = useAuth();
  const location = useLocation();
  const path = location.pathname;

  // Chặn nếu chưa đăng nhập
  if (!isLogin) {
    return <Navigate to="/dangnhap" />;
  }

  // Chặn nếu không phải admin khi vào các trang admin
  if (path.startsWith("/admin") && role !== "Admin") {
    return <Navigate to="/" />;
  }

  // SuperAdmin toàn quyền
  if (vaiTro === "SuperAdmin") return children;

  // Các quyền chi tiết cho từng trang
  if (path.startsWith("/admin")) {
    // Nếu là trang dashboard admin thì cho phép mọi admin
    if (path === "/admin") return children;
    // Nếu là các trang khác, kiểm tra vai trò
    const allowVaiTro = pageVaiTroMap[path];
    if (allowVaiTro && allowVaiTro.includes(vaiTro)) {
      return children;
    } else {
      return <Navigate to="/admin" />;
    }
  }

  return children;
};

export default PrivateRoute;