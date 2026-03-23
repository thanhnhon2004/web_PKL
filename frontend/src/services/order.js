import API from "./api";

// Lấy danh sách hóa đơn
export const getAllOrders = async () => {
  const res = await API.get("/don-hang");
  return res.data;
};

// Lấy chi tiết hóa đơn (nếu cần riêng)
export const getOrderDetail = async (id) => {
  const res = await API.get(`/don-hang/${id}`);
  return res.data;
};

// Cập nhật trạng thái hóa đơn
export const updateOrderStatus = async (id, status) => {
  const res = await API.put(`/don-hang/${id}`, { TrangThai: status });
  return res.data;
};
