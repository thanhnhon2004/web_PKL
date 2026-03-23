import API from "./api";

// Lấy thông tin admin dựa trên id TaiKhoan
export const getAdminInfo = async (taiKhoanId) => {
  try {
    const res = await API.get(`/admin/tk/${taiKhoanId}`);
    return res.data;
  } catch (error) {
    console.error("Lỗi lấy thông tin admin:", error);
    return null;
  }
};
