import type { Metadata } from "next";
import { Playfair_Display, Quicksand } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Xôi Chè Truyền Thống | Tiệc Đầy Tháng & Thôi Nôi",
  description: "Chuyên phục vụ tiệc Đầy Tháng & Thôi Nôi với xôi chè truyền thống, nấu bằng bếp than, không sử dụng phẩm màu. Mang hương vị quê nhà đến ngày vui của gia đình bạn.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${playfair.variable} ${quicksand.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
