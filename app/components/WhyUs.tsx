const features = [
  {
    icon: "🌿",
    title: "100% Không Phẩm Màu",
    description:
      "Màu sắc tự nhiên từ lá dứa, gấc, đậu xanh. An toàn tuyệt đối cho sức khỏe của bé và cả gia đình. Bạn có thể yên tâm khi mời khách.",
  },
  {
    icon: "🔥",
    title: "Nấu Bằng Bếp Than",
    description:
      "Phương pháp truyền thống giữ trọn hương vị đậm đà. Xôi dẻo, chè ngọt thanh như bà nấu ngày xưa. Không gì sánh bằng vị quê nhà.",
  },
  {
    icon: "🌾",
    title: "Nguyên Liệu Chọn Lọc",
    description:
      "Gạo nếp cái hoa vàng, đậu xanh Mộc Châu, dừa tươi Bến Tre. Chúng tôi chọn những gì tốt nhất để mang đến hương vị tuyệt hảo.",
  },
  {
    icon: "👩‍🍳",
    title: "Kinh Nghiệm Lâu Năm",
    description:
      "Hơn 10 năm phục vụ hàng trăm tiệc đầy tháng, thôi nôi. Công thức gia truyền được gìn giữ và hoàn thiện qua nhiều thế hệ.",
  },
  {
    icon: "📦",
    title: "Đóng Gói Đẹp Mắt",
    description:
      "Hộp quà sang trọng, có thể in tên bé theo yêu cầu. Khách nhận quà sẽ ấn tượng và cảm nhận được sự chu đáo của gia đình bạn.",
  },
  {
    icon: "💯",
    title: "Cam Kết Chất Lượng",
    description:
      "Nấu trong ngày, giao hàng đúng giờ, đổi trả nếu không hài lòng. Chúng tôi đặt uy tín lên hàng đầu trong mỗi đơn hàng.",
  },
];

export default function WhyUs() {
  return (
    <section id="features" className="px-[5%] py-24 bg-gradient-to-b from-cream to-white">
      <div className="text-center max-w-[600px] mx-auto mb-16">
        <p className="text-sm text-terracotta uppercase tracking-[3px] font-semibold mb-4">
          Tại Sao Chọn Chúng Tôi
        </p>
        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] text-deep-brown mb-4">
          Khác Biệt Tạo Nên Chất Lượng
        </h2>
        <p className="text-[#666] leading-[1.7]">
          Chúng tôi hiểu rằng ngày đặc biệt của bé xứng đáng được những điều tốt đẹp nhất
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1200px] mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white p-10 rounded-[20px] shadow-[0_10px_40px_rgba(139,69,19,0.08)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-[10px] hover:shadow-[0_20px_50px_rgba(139,69,19,0.15)] before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-gradient-to-r before:from-terracotta before:to-gold before:scale-x-0 before:transition-transform before:duration-300 hover:before:scale-x-100"
          >
            <div className="w-[70px] h-[70px] bg-gradient-to-br from-soft-pink to-cream rounded-[20px] flex items-center justify-center text-[2rem] mb-6">
              {feature.icon}
            </div>
            <h3 className="font-serif text-[1.3rem] text-deep-brown mb-4">
              {feature.title}
            </h3>
            <p className="text-[#666] leading-[1.7] text-[0.95rem]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
