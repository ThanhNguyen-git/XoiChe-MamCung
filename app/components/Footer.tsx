const quickLinks = [
  { href: "#features", label: "Tại Sao Chọn Chúng Tôi" },
  { href: "#menu", label: "Thực Đơn & Giá" },
  { href: "#gallery", label: "Hình Ảnh" },
  { href: "#testimonials", label: "Đánh Giá" },
];

const services = [
  { href: "#", label: "Tiệc Đầy Tháng" },
  { href: "#", label: "Tiệc Thôi Nôi" },
  { href: "#", label: "Đặt Xôi Lẻ" },
  { href: "#", label: "Đặt Chè Lẻ" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white px-[5%] pt-16 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 max-w-[1200px] mx-auto mb-12 text-center lg:text-left">
        {/* Brand */}
        <div className="lg:col-span-1">
          <h3 className="font-serif text-2xl mb-4">
            Xôi Chè <span className="text-terracotta">Truyền Thống</span>
          </h3>
          <p className="text-white/60 leading-[1.7] text-[0.95rem]">
            Mang hương vị quê nhà đến ngày vui của gia đình bạn. Xôi chè tươi
            ngon, nấu bằng bếp than, 100% không phẩm màu.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg mb-6">Liên Kết</h4>
          <ul className="list-none space-y-3">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className="text-white/60 no-underline transition-colors duration-300 text-[0.95rem] hover:text-terracotta"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-serif text-lg mb-6">Dịch Vụ</h4>
          <ul className="list-none space-y-3">
            {services.map((service, index) => (
              <li key={index}>
                <a
                  href={service.href}
                  className="text-white/60 no-underline transition-colors duration-300 text-[0.95rem] hover:text-terracotta"
                >
                  {service.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 pt-8 text-center text-white/40 text-sm">
        <p>© 2024 Xôi Chè Truyền Thống. Tất cả quyền được bảo lưu.</p>
      </div>
    </footer>
  );
}
