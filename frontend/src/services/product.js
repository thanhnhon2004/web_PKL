// Thêm sản phẩm
export const createProduct = async (data) => {
  const res = await API.post("/sanpham", data);
  return res.data;
};
import API from "./api";

// Lấy danh sách sản phẩm
export const getAllProducts = async () => {
  const res = await API.get("/sanpham");
  // Nếu backend trả về { data: [...] }
  if (Array.isArray(res.data)) return res.data;
  if (res.data && Array.isArray(res.data.data)) return res.data.data;
  return [];
};

// Xóa sản phẩm
export const deleteProduct = async (id) => {
  const res = await API.delete(`/sanpham/${id}`);
  return res.data;
};

// Sửa sản phẩm
export const updateProduct = async (id, data) => {
  const res = await API.put(`/sanpham/${id}`, data);
  return res.data;
};
