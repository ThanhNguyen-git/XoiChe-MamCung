const testimonials = [
  {
    text: "Xôi dẻo, thơm mùi gấc tự nhiên. Khách ai cũng khen ngon. Quan trọng là biết chắc không có phẩm màu nên mình rất yên tâm. Sẽ đặt lại cho tiệc thôi nôi!",
    author: "Chị Thùy Linh",
    event: "Tiệc đầy tháng bé Bông - Q.7",
    initials: "TL",
  },
  {
    text: "Giao hàng đúng giờ, đóng gói rất đẹp. Chè trôi nước ngọt vừa, không quá ngấy. Bà ngoại mình ăn còn khen giống vị ngày xưa. Cảm ơn tiệm nhiều!",
    author: "Anh Minh Hoàng",
    event: "Tiệc thôi nôi bé Min - Thủ Đức",
    initials: "MH",
  },
  {
    text: "Đặt gói 100 phần, được tư vấn nhiệt tình từ chọn món đến cách bày biện. Hộp quà in tên bé rất xinh, khách mang về ai cũng thích. 10 điểm!",
    author: "Chị Ngọc Hân",
    event: "Tiệc đầy tháng bé Sóc - Q.2",
    initials: "NH",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-[5%] py-24 bg-gradient-to-br from-soft-pink to-cream">
      <div className="text-center max-w-[600px] mx-auto mb-16">
        <p className="text-sm text-terracotta uppercase tracking-[3px] font-semibold mb-4">
          Đánh Giá
        </p>
        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] text-deep-brown mb-4">
          Khách Hàng Nói Gì Về Chúng Tôi
        </h2>
        <p className="text-[#666] leading-[1.7]">
          Niềm vui của gia đình bạn là động lực của chúng tôi
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-[1200px] mx-auto">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white p-10 rounded-[20px] shadow-[0_10px_40px_rgba(139,69,19,0.1)] relative"
          >
            <span className="font-serif text-[6rem] text-terracotta opacity-20 absolute top-[10px] left-[20px] leading-none">
              &quot;
            </span>
            <div className="relative z-10">
              <div className="text-gold mb-4 text-xl">★★★★★</div>
              <p className="text-[1.05rem] leading-[1.8] text-[#555] mb-6 italic">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-[50px] h-[50px] rounded-full bg-gradient-to-br from-terracotta to-gold flex items-center justify-center text-white font-semibold">
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-serif text-deep-brown text-base">
                    {testimonial.author}
                  </h4>
                  <p className="text-sm text-[#888]">{testimonial.event}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
