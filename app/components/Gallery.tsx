const galleryItems = [
  { emoji: "🍚", large: true },
  { emoji: "🍡", large: false },
  { emoji: "🥥", large: false },
  { emoji: "🎂", large: false },
  { emoji: "🎁", large: false },
];

export default function Gallery() {
  return (
    <section id="gallery" className="px-[5%] py-24 bg-white">
      <div className="text-center max-w-[600px] mx-auto mb-16">
        <p className="text-sm text-terracotta uppercase tracking-[3px] font-semibold mb-4">
          Hình Ảnh
        </p>
        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] text-deep-brown mb-4">
          Những Khoảnh Khắc Đáng Nhớ
        </h2>
        <p className="text-[#666] leading-[1.7]">
          Xem các tiệc chúng tôi đã phục vụ
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-[1200px] mx-auto">
        {galleryItems.map((item, index) => (
          <div
            key={index}
            className={`rounded-[15px] overflow-hidden relative bg-gradient-to-br from-soft-pink to-cream flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.02] group ${
              item.large
                ? "col-span-1 md:col-span-2 row-span-1 lg:row-span-2 h-[300px] lg:h-auto text-[6rem] lg:text-[8rem]"
                : "h-[200px] text-[4rem]"
            }`}
          >
            {item.emoji}
            <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
}
