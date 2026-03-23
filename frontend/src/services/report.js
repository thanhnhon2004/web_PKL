import API from "./api";

// Lấy dữ liệu doanh thu cho biểu đồ
export const getRevenueChart = async (type = "month", from, to) => {
  const params = {};
  if (type) params.type = type;
  if (from) params.from = from;
  if (to) params.to = to;
  const res = await API.get("/bao-cao/doanh-thu-bieu-do", { params });
  return res.data;
};

// Lấy top sản phẩm bán chạy
export const getTopProducts = async (limit = 5) => {
  const res = await API.get(`/bao-cao/top-san-pham?limit=${limit}`);
  return res.data;
};

// Lấy thống kê khách hàng
export const getCustomerStats = async () => {
  const res = await API.get("/bao-cao/thong-ke-khach-hang");
  return res.data;
};

// Xuất báo cáo Excel
export const exportReportExcel = async (type = "month", from, to) => {
  const params = {};
  if (type) params.type = type;
  if (from) params.from = from;
  if (to) params.to = to;
  return API.get("/bao-cao/xuat-excel", { params, responseType: "blob" });
};
