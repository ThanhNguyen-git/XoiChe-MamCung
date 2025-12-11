const trustItems = [
  {
    icon: "🔥",
    title: "Nấu Bếp Than",
    description: "Hương vị truyền thống",
  },
  {
    icon: "🌱",
    title: "Không Phẩm Màu",
    description: "An toàn cho bé",
  },
  {
    icon: "⏰",
    title: "Nấu Trong Ngày",
    description: "Tươi ngon 100%",
  },
  {
    icon: "🚚",
    title: "Giao Hàng Tận Nơi",
    description: "Đúng giờ, đúng hẹn",
  },
];

export default function TrustStrip() {
  return (
    <div className="bg-white px-[5%] py-8 flex justify-center gap-8 lg:gap-16 flex-wrap shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
      {trustItems.map((item, index) => (
        <div key={index} className="flex items-center gap-4">
          <div className="w-[50px] h-[50px] bg-cream rounded-full flex items-center justify-center text-2xl">
            {item.icon}
          </div>
          <div>
            <h4 className="font-serif text-deep-brown text-base">{item.title}</h4>
            <p className="text-sm text-[#888]">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
