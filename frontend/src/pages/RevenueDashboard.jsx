import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import {
  getRevenueChart,
  getTopProducts,
  getCustomerStats,
  exportReportExcel,
} from "../services/report";
import { Filler } from "chart.js";
ChartJS.register(Filler);
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function RevenueDashboard() {
  const [revenueData, setRevenueData] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [customerStats, setCustomerStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState("month");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const [revenue, top, stats] = await Promise.all([
        getRevenueChart(type),
        getTopProducts(5),
        getCustomerStats(),
      ]);
      setRevenueData(revenue);
      setTopProducts(top);
      setCustomerStats(stats);
      setLoading(false);
    }
    fetchData();
  }, [type]);

  // Chuẩn hóa dữ liệu cho chart
  const chartLabels = revenueData.map(item => {
    if (type === "year") return item._id.year;
    if (type === "month") return `${item._id.month}/${item._id.year}`;
    return `${item._id.day}/${item._id.month}/${item._id.year}`;
  });
  const chartValues = revenueData.map(item => item.doanhThu);

  const handleExport = async () => {
    const res = await exportReportExcel(type);
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `bao_cao_doanh_thu.xlsx`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">Thống kê doanh thu</h2>
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="bg-white rounded shadow p-4 flex-1 min-w-[220px]">
          <div className="text-gray-500">Tổng khách hàng</div>
          <div className="text-2xl font-bold">{customerStats?.tong ?? "-"}</div>
        </div>
        <div className="bg-white rounded shadow p-4 flex-1 min-w-[220px]">
          <div className="text-gray-500">Khách hàng mới tháng này</div>
          <div className="text-2xl font-bold">{customerStats?.khachHangMoi ?? "-"}</div>
        </div>
        <div className="bg-white rounded shadow p-4 flex-1 min-w-[220px]">
          <div className="text-gray-500">Đang hoạt động</div>
          <div className="text-2xl font-bold">{customerStats?.hoatDong ?? "-"}</div>
        </div>
        <div className="bg-white rounded shadow p-4 flex-1 min-w-[220px]">
          <div className="text-gray-500">Bị khóa</div>
          <div className="text-2xl font-bold">{customerStats?.khoa ?? "-"}</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-6 mb-8">
        <div className="bg-white rounded shadow p-4 flex-1 min-w-[350px]">
          <div className="flex justify-between items-center mb-2">
            <div className="font-semibold">Biểu đồ doanh thu</div>
            <select value={type} onChange={e => setType(e.target.value)} className="border rounded px-2 py-1">
              <option value="day">Theo ngày</option>
              <option value="month">Theo tháng</option>
              <option value="year">Theo năm</option>
            </select>
          </div>
          <Line
            data={{
              labels: chartLabels,
              datasets: [
                {
                  label: "Doanh thu (VNĐ)",
                  data: chartValues,
                  borderColor: "#2563eb",
                  backgroundColor: "rgba(37,99,235,0.1)",
                  tension: 0.3,
                  fill: true,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: {
                legend: { display: false },
                tooltip: { enabled: true },
              },
              scales: {
                y: { beginAtZero: true, ticks: { callback: v => v.toLocaleString() } },
              },
            }}
          />
        </div>
        <div className="bg-white rounded shadow p-4 flex-1 min-w-[350px]">
          <div className="font-semibold mb-2">Top sản phẩm bán chạy</div>
          <ol className="list-decimal pl-6">
            {topProducts.map((sp, idx) => (
              <li key={sp._id} className="mb-1">
                <span className="font-semibold">{sp.TenSP}</span> <span className="text-gray-500">({sp.soLuongBan} bán)</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <button
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold"
        onClick={handleExport}
      >
        Xuất báo cáo Excel
      </button>
    </div>
  );
}
