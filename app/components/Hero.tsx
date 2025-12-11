export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row items-center px-[5%] pt-24 lg:pt-32 pb-16 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-full lg:w-[55%] h-1/2 lg:h-full bg-gradient-to-br from-soft-pink to-[#F5E6D3] rounded-bl-[0_0_0_40%/0_0_0_20%] lg:rounded-bl-[40%_20%] -z-10" />

      {/* Content */}
      <div className="flex-1 max-w-full lg:max-w-[600px] text-center lg:text-left animate-fadeInUp">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-[30px] text-[0.85rem] text-warm-brown mb-6 shadow-[0_4px_15px_rgba(139,69,19,0.1)] animate-fadeInUp-delay-1">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-sage">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          100% Nguyên Liệu Tự Nhiên
        </div>

        <h1 className="font-serif text-[clamp(2rem,5vw,4rem)] font-semibold text-deep-brown leading-[1.2] mb-6">
          Xôi Chè Cho Ngày{" "}
          <span className="text-terracotta relative">
            Đặc Biệt
            <span className="absolute bottom-[5px] left-0 w-full h-2 bg-gold opacity-30 -z-10" />
          </span>{" "}
          Của Bé
        </h1>

        <p className="text-lg leading-[1.8] text-[#666] mb-8 animate-fadeInUp-delay-2">
          Chuyên phục vụ tiệc Đầy Tháng & Thôi Nôi với xôi chè truyền thống, nấu
          bằng bếp than, không sử dụng phẩm màu. Mang hương vị quê nhà đến ngày
          vui của gia đình bạn.
        </p>

        <div className="flex gap-4 flex-wrap justify-center lg:justify-start animate-fadeInUp-delay-3">
          <a
            href="#contact"
            className="bg-terracotta text-white px-8 py-4 rounded-[30px] no-underline font-semibold inline-flex items-center gap-2 transition-all duration-300 shadow-[0_4px_15px_rgba(198,123,92,0.3)] hover:-translate-y-[3px] hover:shadow-[0_8px_25px_rgba(198,123,92,0.4)]"
          >
            Nhận Báo Giá Ngay
            <span>→</span>
          </a>
          <a
            href="#menu"
            className="bg-transparent text-deep-brown px-8 py-4 rounded-[30px] no-underline font-semibold border-2 border-deep-brown transition-all duration-300 hover:bg-deep-brown hover:text-white"
          >
            Xem Thực Đơn
          </a>
        </div>
      </div>

      {/* Image */}
      <div className="flex-1 flex justify-center items-center relative mt-12 lg:mt-0">
        <div className="w-[300px] h-[300px] lg:w-[450px] lg:h-[450px] rounded-full bg-gradient-to-br from-white to-soft-pink flex items-center justify-center shadow-[0_30px_60px_rgba(139,69,19,0.15)] animate-float relative overflow-hidden">
          <span className="text-[6rem] lg:text-[8rem] absolute opacity-90">🍚</span>
        </div>
        <span className="absolute top-[10%] right-[10%] text-5xl animate-floatAround">
          🍡
        </span>
        <span className="absolute bottom-[20%] left-[5%] text-5xl animate-floatAround-delay-1">
          🥥
        </span>
        <span className="absolute top-1/2 right-[5%] text-5xl animate-floatAround-delay-2">
          🌿
        </span>
      </div>
    </section>
  );
}
