import React, { useState } from "react";
import Footer from "../components/Footer";
const Home = () => {
  const slides = [
    {
      image: "/banner1.jpg",
      brand: "KAWASAKI",
      title: "Kawasaki Ninja H2",
      description: "Mẫu xe thể thao mạnh mẽ, thiết kế hiện đại. Động cơ: Siêu nạp 4 xi-lanh, dung tích 998cc "
    },
    {
      image: "/banner2.jpg",
      brand: "Hãng xe B",
      title: "Xe B2",
      description: "Phong cách sang trọng, trải nghiệm đỉnh cao.",
    },
    {
      image: "/banner3.jpg",
      brand: "Hãng xe C",
      title: "Xe C3",
      description: "Tiết kiệm nhiên liệu, phù hợp gia đình.",
    },
    {
      image: "/banner4.jpg",
      brand: "Hãng xe D",
      title: "Xe D4",
      description: "Công nghệ tiên tiến, an toàn vượt trội.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const changeBanner = (index) => {
    setCurrentIndex(index);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };
const news = [
    {
      image: "/news1.jpg",
      title: "Speed cycle",
      author: "Den",
      date: "20-12-2019",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    },
    {
      image: "/news2.jpg",
      title: "Speed cycle",
      author: "Den",
      date: "20-12-2019",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    },
    {
      image: "/news3.jpg",
      title: "Jump cycle",
      author: "Den",
      date: "20-12-2019",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    },
  ];
  return (
    <>
    <div className="w-full mx-auto text-center">
      {/* Banner chính */}
      <div className="relative w-full h-140 overflow-hidden rounded-lg shadow-lg">
        <img
          src={slides[currentIndex].image}
          alt="Banner chính"
          className="w-full h-full object-cover transition-opacity duration-500"
        />
        {/* Nội dung chữ */}
        <div className="absolute top-1/4 left-30 text-left text-white max-w-md">
       <h4 className="text-2xl font-semibold">{slides[currentIndex].brand}</h4>
<h1 className="text-5xl font-bold mt-2">{slides[currentIndex].title}</h1>
<p className="text-xl mt-2">{slides[currentIndex].description}</p>
          <div className="flex gap-4 mt-4">
            <button className="bg-white border border-black text-black px-4 py-2 rounded-md hover:bg-black hover:text-white transition">
              Liên hệ
            </button>
            <button className="bg-white border border-black text-black px-4 py-2 rounded-md hover:bg-black hover:text-white transition">
              Xem thêm
            </button>
          </div>
                
             
            
        </div>
       
      </div>

      {/* Thumbnails */}
      <div className="flex justify-center gap-3 mt-4">
        {slides.map((slide, index) => (
          <img
            key={index}
            src={slide.image}
            alt={`Thumbnail ${index}`}
            onClick={() => changeBanner(index)}
            className={`w-20 h-16 object-cover cursor-pointer rounded-md border-2 transition 
              ${index === currentIndex ? "border-blue-500" : "border-transparent hover:border-gray-400"}`}
          />
        ))}
      </div>
    </div>
{/*section nội dung 1  */}
   <div className="w-full py-12">
          <h1 className="text-5xl text-center font-semibold text-gray-800 ">Our cycle</h1>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center px-6 md:px-12">
        
        {/* Hình sản phẩm */}
        <div className="flex-1 flex justify-center mb-8 md:mb-0">
          <img
            src="/section1.png" // thay bằng ảnh thực tế
            alt="Xe đạp"
            className="w-full max-w-md object-contain"
          />
        </div>

        {/* Nội dung chữ */}
        <div className="flex-1 text-left md:pl-12">
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Cycles</h2>
          <p className="text-gray-700 mt-4">
            It is a long established fact that a reader readable content of a page 
            when looking at its layout. The point of using Lorem Ipsum is that it 
            has a more-or-less normal distribution of letters.
          </p>
          <div className="flex items-center gap-6 mt-6">
            <button className="bg-white border border-black text-black px-6 py-2 rounded-md hover:bg-black hover:text-white transition">
              Buy Now
            </button>
            <span className="text-lg font-semibold text-gray-900">Price $200</span>
          </div>
        </div>
      </div>
    </div>
    <hr />
    {/*section nội dung 2  */}
   <div className="w-full ">
          <h1 className="text-5xl text-center font-semibold text-gray-800 ">Our cycle</h1>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center px-6 md:px-12">
       {/* Nội dung chữ */}
        <div className="flex-1 text-left md:pl-12">
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Cycles</h2>
          <p className="text-gray-700 mt-4">
            It is a long established fact that a reader readable content of a page 
            when looking at its layout. The point of using Lorem Ipsum is that it 
            has a more-or-less normal distribution of letters.
          </p>
          <div className="flex items-center gap-6 mt-6">
            <button className="bg-white border border-black text-black px-6 py-2 rounded-md hover:bg-black hover:text-white transition">
              Buy Now
            </button>
            <span className="text-lg font-semibold text-gray-900">Price $200</span>
          </div>
        </div> 
        {/* Hình sản phẩm */}
        <div className="flex-1 flex justify-center mb-8 md:mb-0">
          <img
            src="/section2.png" // thay bằng ảnh thực tế
            alt="Xe đạp"
            className="w-full max-w-md object-contain"
          />
        </div>

        
      </div>
    </div>
    <hr />
    {/* Section sản phẩm nổi bật */}
            <div className="w-full py-12 bg-gray-50">
              <h1 className="text-4xl text-center font-bold text-gray-800 mb-8">Sản phẩm nổi bật</h1>
              <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
                {[
                  {img: '/a2.jpg', ten: 'Yamaha R1', soluong: 5, gia: 500000000},
                  {img: '/a3.jpg', ten: 'Honda CBR1000RR', soluong: 3, gia: 650000000},
                  {img: '/H2.jpg', ten: 'Suzuki GSX-R1000', soluong: 2, gia: 480000000},
                  {img: '/s1.png', ten: 'BMW S1000RR', soluong: 4, gia: 900000000},
                  {img: '/s2.png', ten: 'Ducati Panigale V4', soluong: 1, gia: 1200000000},
                  {img: '/s3.jpg', ten: 'Kawasaki ZX-10R', soluong: 6, gia: 700000000},
                  {img: '/section1.png', ten: 'Aprilia RSV4', soluong: 2, gia: 950000000},
                  {img: '/s3.jpg', ten: 'MV Agusta F4', soluong: 1, gia: 1500000000},
                ].map((sp, idx) => (
                  <div key={idx} className="bg-white border border-black rounded-lg p-4 flex flex-col items-center shadow-sm">
                    <img src={sp.img} alt={sp.ten} className="w-32 h-32 object-cover rounded mb-3 border border-black" />
                    <div className="font-bold text-lg mb-1 text-center">{sp.ten}</div>
                    <div className="text-gray-700 mb-1">Số lượng: <span className="font-semibold">{sp.soluong}</span></div>
                    <div className="text-yellow-700 font-bold mb-3">{sp.gia.toLocaleString()} ₫</div>
                    <button onClick={() => window.location.href='/shop'} className="bg-white border border-black text-black px-4 py-1 rounded-md hover:bg-black hover:text-white transition">Xem thêm</button>
                  </div>
                ))}
              </div>
            </div>
            <hr />
               {/* Section sản phẩm ưu đãi */}
                <div className="w-full py-12 bg-gray-50">
                  <h1 className="text-4xl text-center font-bold text-black mb-8">Sản phẩm ưu đãi</h1>
                  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
                    {[
                      {img: '/sp1.jpg', ten: 'Yamaha R1', soluong: 5, gia: 500000000, giacu: 550000000},
                      {img: '/sp2.jpg', ten: 'Honda CBR1000RR', soluong: 3, gia: 600000000, giacu: 650000000},
                      {img: '/sp3.jpg', ten: 'Suzuki GSX-R1000', soluong: 2, gia: 450000000, giacu: 480000000},
                      {img: '/sp4.jpg', ten: 'BMW S1000RR', soluong: 4, gia: 850000000, giacu: 900000000},
                      {img: '/sp5.jpg', ten: 'Ducati Panigale V4', soluong: 1, gia: 1100000000, giacu: 1200000000},
                      {img: '/sp6.jpg', ten: 'Kawasaki ZX-10R', soluong: 6, gia: 650000000, giacu: 700000000},
                      {img: '/sp7.jpg', ten: 'Aprilia RSV4', soluong: 2, gia: 900000000, giacu: 950000000},
                      {img: '/sp8.jpg', ten: 'MV Agusta F4', soluong: 1, gia: 1400000000, giacu: 1500000000},
                    ].map((sp, idx) => (
                      <div key={idx} className="bg-white border border-black rounded-lg p-4 flex flex-col items-center shadow-sm">
                        <img src={sp.img} alt={sp.ten} className="w-32 h-32 object-cover rounded mb-3 border border-black" />
                        <div className="font-bold text-lg mb-1 text-center">{sp.ten}</div>
                        <div className="text-gray-700 mb-1">Số lượng: <span className="font-semibold">{sp.soluong}</span></div>
                        <div className="mb-1">
                          <span className="text-gray-400 line-through mr-2">{sp.giacu.toLocaleString()} ₫</span>
                          <span className="text-red-600 font-bold">{sp.gia.toLocaleString()} ₫</span>
                        </div>
                        <button onClick={() => window.location.href='/shop'} className="bg-white border border-black text-black px-4 py-1 rounded-md hover:bg-black hover:text-white transition">Xem thêm</button>
                      </div>
                    ))}
                  </div>
                </div>
                <hr />
                {/* Section sản phẩm bán chạy */}
                <div className="w-full py-12 bg-gray-50">
                  <h1 className="text-4xl text-center font-bold text-black mb-8">Sản phẩm bán chạy</h1>
                  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
                    {[
                      {img: '/a1.jpg', ten: 'Yamaha R1', sold: 120, gia: 500000000},
                      {img: '/a2.jpg', ten: 'Honda CBR1000RR', sold: 98, gia: 650000000},
                      {img: '/a3.jpg', ten: 'Suzuki GSX-R1000', sold: 87, gia: 480000000},
                      {img: '/a4.jpg', ten: 'BMW S1000RR', sold: 75, gia: 900000000},
                      {img: '/a5.jpg', ten: 'Ducati Panigale V4', sold: 60, gia: 1200000000},
                      {img: '/a6.jpg', ten: 'Kawasaki ZX-10R', sold: 110, gia: 700000000},
                      {img: '/a7.jpg', ten: 'Aprilia RSV4', sold: 55, gia: 950000000},
                      {img: '/a8.jpg', ten: 'MV Agusta F4', sold: 40, gia: 1500000000},
                    ].map((sp, idx) => (
                      <div key={idx} className="bg-white border border-black rounded-lg p-4 flex flex-col items-center shadow-sm">
                        <img src={sp.img} alt={sp.ten} className="w-32 h-32 object-cover rounded mb-3 border border-black" />
                        <div className="font-bold text-lg mb-1 text-center">{sp.ten}</div>
                        <div className="text-green-700 mb-1">Đã bán: <span className="font-semibold">{sp.sold}</span></div>
                        <div className="text-yellow-700 font-bold mb-3">{sp.gia.toLocaleString()} ₫</div>
                        <button onClick={() => window.location.href='/shop'} className="bg-white border border-black text-black px-4 py-1 rounded-md hover:bg-black hover:text-white transition">Xem thêm</button>
                      </div>
                    ))}
                  </div>
                </div>
    {/* new */}
     <div className="w-full bg-black py-12 text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Tiêu đề */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold">News</h2>
          <p className="mt-4 text-gray-200 max-w-2xl mx-auto">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>
        </div>

        {/* Danh sách bài viết */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <div
              key={index}
              className="bg-white text-gray-900 rounded-lg shadow-lg overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Post by {item.author} | {item.date}
                </p>
                <p className="mt-4 text-gray-700 text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>


    <div className="w-full bg-black py-16 flex justify-center items-center">
      <div className="  p-8 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          A Call Back
        </h2>
        <form className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-white font-medium mb-1">Name</label>
            <input
  type="text"
  placeholder="Enter your name"
  className="w-full bg-white border border-gray-300 rounded-3xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white focus:border-white"
/>
          </div>
          {/* Email */}
          <div>
            <label className="block text-white font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border bg-white border-gray-300 rounded-3xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          {/* Phone Number */}
          <div>
            <label className="block text-white font-medium mb-1">Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full border bg-white border-gray-300 rounded-3xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          {/* Message */}
          <div>
            <label className="block text-white font-medium mb-1">Message</label>
            <textarea
              rows="4"
              placeholder="Enter your message"
              className="w-full border bg-white border-gray-300 rounded-3xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            ></textarea>
          </div>
          {/* Button */}
          <div className="text-center">
            <button
                type="submit"
                className="bg-white border border-black text-black font-semibold px-6 py-2 rounded-md hover:bg-black hover:text-white transition"
              >
                SEND
              </button>
          </div>
        </form>
      </div>
    </div>
    <Footer/>
    </>
  );
};
export default Home;
