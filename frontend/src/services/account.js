// Xóa tài khoản (admin hoặc khách hàng)
export const deleteAccount = async (id) => {
  const res = await API.delete(`/accounts/delete/${id}`);
  return res.data;
};
// Thêm tài khoản (admin hoặc khách hàng)
export const createAccount = async (data) => {
  const res = await API.post("/account/create-account", data);
  return res.data;
};
import API from "./api";

// Lấy toàn bộ tài khoản (admin + khách hàng)
export const getAllAccounts = async () => {
  const res = await API.get("/accounts/all");
  return res.data;
};

// Sửa thông tin tài khoản (admin hoặc khách hàng)
export const updateAccount = async (id, data) => {
  const res = await API.put(`/accounts/update/${id}`, data);
  return res.data;
};
