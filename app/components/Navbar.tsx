"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#features", label: "Tại Sao Chọn Chúng Tôi" },
    { href: "#menu", label: "Thực Đơn" },
    { href: "#gallery", label: "Hình Ảnh" },
    { href: "#testimonials", label: "Đánh Giá" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 px-[5%] py-6 flex justify-between items-center z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-cream shadow-[0_2px_20px_rgba(139,69,19,0.1)]"
            : "bg-gradient-to-b from-cream to-transparent"
        }`}
      >
        <a
          href="#"
          className="font-serif text-2xl font-semibold text-deep-brown no-underline"
        >
          Xôi Chè <span className="text-terracotta">Truyền Thống</span>
        </a>

        <ul className="hidden md:flex gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="no-underline text-deep-brown font-medium text-[0.95rem] relative transition-colors duration-300 hover:text-terracotta after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-terracotta after:transition-[width] after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="bg-terracotta text-white px-6 py-3 rounded-[30px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_15px_rgba(198,123,92,0.4)]"
            >
              Đặt Hàng Ngay
            </a>
          </li>
        </ul>

        <button
          className="md:hidden bg-transparent border-none text-2xl text-deep-brown cursor-pointer"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-cream z-[70] shadow-[-4px_0_20px_rgba(0,0,0,0.1)] transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <span className="font-serif text-xl font-semibold text-deep-brown">
              Menu
            </span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-transparent border-none text-2xl text-deep-brown cursor-pointer"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <ul className="list-none space-y-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-3 text-deep-brown font-medium text-lg no-underline border-b border-deep-brown/10 transition-colors hover:text-terracotta"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-center bg-terracotta text-white px-6 py-4 rounded-[30px] font-semibold transition-all duration-300 hover:shadow-[0_4px_15px_rgba(198,123,92,0.4)]"
              >
                Đặt Hàng Ngay
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
