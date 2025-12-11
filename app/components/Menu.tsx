const menuItems = [
  {
    name: "Gói Ấm Cúng",
    price: "Từ 2.500.000đ",
    description: "Phù hợp cho tiệc nhỏ 20-30 khách, gia đình và bạn bè thân thiết",
    includes: [
      "20 phần xôi gấc đỏ (hoặc xôi đậu xanh)",
      "20 phần chè trôi nước",
      "Hộp đựng xinh xắn",
      "Giao hàng miễn phí nội thành",
    ],
  },
  {
    name: "Gói Hạnh Phúc",
    price: "Từ 4.500.000đ",
    description: "Lựa chọn phổ biến nhất cho tiệc 40-60 khách mời",
    includes: [
      "50 phần xôi gấc + xôi đậu xanh",
      "50 phần chè (2 loại tự chọn)",
      "Hộp quà cao cấp",
      "In tên bé theo yêu cầu",
      "Giao hàng + setup miễn phí",
    ],
  },
  {
    name: "Gói Viên Mãn",
    price: "Từ 8.000.000đ",
    description: "Trọn gói sang trọng cho tiệc lớn 80-100 khách",
    includes: [
      "100 phần xôi (3 loại tự chọn)",
      "100 phần chè (3 loại tự chọn)",
      "Bánh bao chay mini",
      "Hộp quà VIP + thiệp",
      "Tư vấn menu + setup hoàn chỉnh",
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="px-[5%] py-24 bg-deep-brown relative overflow-hidden menu-pattern">
      <div className="text-center max-w-[600px] mx-auto mb-16 relative z-10">
        <p className="text-sm text-gold uppercase tracking-[3px] font-semibold mb-4">
          Thực Đơn
        </p>
        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] text-white mb-4">
          Combo Tiệc Đầy Tháng & Thôi Nôi
        </h2>
        <p className="text-white/70 leading-[1.7]">
          Đa dạng lựa chọn phù hợp với số lượng khách và ngân sách của bạn
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-[1200px] mx-auto relative z-10">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[20px] p-8 transition-all duration-300 hover:bg-white/10 hover:scale-[1.02]"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-serif text-[1.4rem] text-white">{item.name}</h3>
              <span className="bg-gold text-deep-brown px-4 py-2 rounded-[20px] font-bold text-sm">
                {item.price}
              </span>
            </div>
            <p className="text-white/70 leading-[1.7] mb-4">{item.description}</p>
            <ul className="list-none">
              {item.includes.map((include, idx) => (
                <li
                  key={idx}
                  className="text-white/80 py-2 border-b border-white/10 last:border-b-0 flex items-center gap-2 text-[0.95rem]"
                >
                  <span className="text-sage font-bold">✓</span>
                  {include}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
