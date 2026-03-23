import API from "./api";

// Lấy danh sách khách hàng
export const getAllCustomers = async () => {
  const res = await API.get("/khachhang");
  return res.data;
};

// Lấy chi tiết khách hàng
export const getCustomerDetail = async (id) => {
  const res = await API.get(`/khachhang/${id}`);
  return res.data;
};

// Lấy thông tin tài khoản của khách hàng
export const getCustomerByAccount = async (maTK) => {
  const res = await API.get(`/khachhang/by-account/${maTK}`);
  return res.data;
};

// Lấy danh sách hóa đơn của khách hàng
export const getOrdersByCustomer = async (maKH) => {
  const res = await API.get(`/don-hang/khach-hang/${maKH}`);
  return res.data;
};
