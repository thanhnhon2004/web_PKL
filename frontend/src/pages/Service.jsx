
import React from "react";
import Footer from "../components/Footer";

const services = [
  {
    title: "Bảo dưỡng xe máy",
    description: "Dịch vụ bảo dưỡng định kỳ, thay dầu nhớt, kiểm tra phanh, lốp, bugi, lọc gió và các chi tiết quan trọng khác để xe luôn vận hành êm ái.",
    icon: "🛠️",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Sửa chữa chuyên sâu",
    description: "Sửa chữa động cơ, hộp số, hệ thống điện, phun xăng điện tử, xử lý các lỗi phức tạp bởi đội ngũ kỹ thuật viên giàu kinh nghiệm.",
    icon: "🔧",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Độ xe & nâng cấp",
    description: "Tư vấn, lắp đặt phụ kiện, nâng cấp ngoại hình, hiệu suất, âm thanh, ánh sáng cho xe máy theo yêu cầu cá nhân hóa.",
    icon: "🏍️",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80"
  }
];

const stats = [
  { label: "Khách hàng hài lòng", value: "50k+", icon: "😊" },
  { label: "Dịch vụ đã thực hiện", value: "256", icon: "🛠️" },
  { label: "Năm kinh nghiệm", value: "10+", icon: "🏆" },
  { label: "Chi nhánh toàn quốc", value: "25+", icon: "📍" },
];

export default function Service() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-between border-t border-black">
      {/* HERO SECTION */}
      <div className="bg-white py-12 px-4 sm:px-6 lg:px-8 border-b border-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-4">Chăm sóc & Dịch vụ xe máy toàn diện</h1>
            <p className="text-lg text-black mb-6">Đội ngũ kỹ thuật viên chuyên nghiệp, dịch vụ đa dạng, tận tâm đồng hành cùng bạn trên mọi hành trình.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-white border border-black text-black font-semibold px-6 py-3 rounded-lg hover:bg-black hover:text-white transition">Tư vấn miễn phí</button>
              <button className="bg-white border border-black text-black font-semibold px-6 py-3 rounded-lg hover:bg-black hover:text-white transition">Xem bảng giá</button>
            </div>
            <div className="flex gap-4 mt-8 justify-center md:justify-start">
              <div className="flex items-center gap-2 bg-white border border-black rounded-lg px-4 py-2"><span className="text-2xl">🛡️</span> Cam kết chất lượng</div>
              <div className="flex items-center gap-2 bg-white border border-black rounded-lg px-4 py-2"><span className="text-2xl">⏱️</span> Nhanh chóng - Đúng hẹn</div>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <img src="/a.jpg" alt="Hero Service" className="rounded-2xl border-2 border-black w-full max-w-md object-cover" />
          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="bg-white py-10 border-b border-black">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-black border border-black rounded-lg py-6 bg-white">
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-base opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES HORIZONTAL CARDS */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left: Content */}
            <div>
              <h2 className="text-3xl font-bold text-black mb-4">Dịch vụ nổi bật</h2>
              <p className="text-lg text-black mb-6">Chúng tôi cung cấp đầy đủ các dịch vụ chăm sóc, sửa chữa, bảo dưỡng và nâng cấp xe máy với đội ngũ kỹ thuật viên chuyên nghiệp, tận tâm.</p>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex-1 min-w-[180px] bg-white border border-black rounded-lg p-4 flex flex-col items-start">
                  <span className="text-2xl mb-2">🛠️</span>
                  <div className="font-bold text-black mb-1">Bảo dưỡng & Định kỳ</div>
                  <div className="text-black text-sm">Thay dầu, kiểm tra phanh, lốp, bugi, lọc gió...</div>
                </div>
                <div className="flex-1 min-w-[180px] bg-white border border-black rounded-lg p-4 flex flex-col items-start">
                  <span className="text-2xl mb-2">🔧</span>
                  <div className="font-bold text-black mb-1">Sửa chữa chuyên sâu</div>
                  <div className="text-black text-sm">Động cơ, hộp số, điện, phun xăng điện tử...</div>
                </div>
                <div className="flex-1 min-w-[180px] bg-white border border-black rounded-lg p-4 flex flex-col items-start">
                  <span className="text-2xl mb-2">🏍️</span>
                  <div className="font-bold text-black mb-1">Độ xe & Nâng cấp</div>
                  <div className="text-black text-sm">Phụ kiện, ngoại hình, hiệu suất, ánh sáng...</div>
                </div>
              </div>
              <button className="bg-white border border-black text-black font-semibold px-6 py-3 rounded-lg hover:bg-black hover:text-white transition">Xem bảng giá</button>
            </div>
            {/* Right: Image + badge */}
            <div className="relative flex flex-col items-center">
              <img src="/b2.jpg" alt="Dịch vụ nổi bật" className="rounded-2xl border-2 border-black w-full max-w-md object-cover" />
              <div className="absolute top-4 left-4 bg-white border border-black rounded-lg px-6 py-3 shadow text-center">
                <div className="text-2xl font-bold text-orange-600">20+</div>
                <div className="text-black text-sm font-semibold">Năm Kinh Nghiệm</div>
              </div>
            </div>
          </div>
        </div>
      </div>
          {/* SECTION BỐ CỤC MỚI */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left: Image */}
          <div>
            <img src="/b1.jpg" alt="Industry" className="rounded-2xl border-2 border-black w-full max-w-md object-cover" />
          </div>
          {/* Right: Content */}
          <div>
            <h2 className="text-3xl font-bold text-black mb-2">
              <span className="text-gray-800">Năng lực </span>
              <span className="text-orange-600">chuyên ngành</span>
            </h2>
            <p className="text-black mb-4">Chúng tôi tự hào cung cấp các giải pháp dịch vụ chuyên sâu cho nhiều lĩnh vực vận tải, logistics, bảo trì và hỗ trợ kỹ thuật với đội ngũ chuyên gia giàu kinh nghiệm.</p>
            <div className="grid grid-cols-2 gap-2 mb-6">
              <ul className="list-disc list-inside text-black text-sm space-y-1">
                <li>Vận chuyển hàng hóa</li>
                <li>Dịch vụ kho bãi</li>
                <li>Bảo trì thiết bị</li>
              </ul>
              <ul className="list-disc list-inside text-black text-sm space-y-1">
                <li>Logistics toàn diện</li>
                <li>Hỗ trợ kỹ thuật</li>
                <li>Phản hồi 24/7</li>
              </ul>
            </div>
            <button className="bg-white border border-black text-black font-semibold px-6 py-2 rounded-lg hover:bg-black hover:text-white transition">Liên hệ ngay</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}