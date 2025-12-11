"use client";

import { useActionState, useEffect, useState } from "react";
import { submitContactForm, ContactFormState } from "../actions/contact";

const contactDetails = [
  {
    icon: "📞",
    title: "Hotline",
    value: "0909 XXX XXX",
  },
  {
    icon: "💬",
    title: "Zalo",
    value: "0909 XXX XXX",
  },
  {
    icon: "📍",
    title: "Khu vực phục vụ",
    value: "TP.HCM và các tỉnh lân cận",
  },
  {
    icon: "⏰",
    title: "Giờ làm việc",
    value: "7:00 - 21:00 (Cả CN & Lễ)",
  },
];

const initialState: ContactFormState = {
  success: false,
  message: "",
};

export default function Contact() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setMinDate(tomorrow.toISOString().split("T")[0]);
  }, []);

  // Reset form on success
  useEffect(() => {
    if (state.success) {
      setPhone("");
      setEventDate("");
    }
  }, [state.success]);

  // Hiện thông báo trong 5 giây rồi ẩn
  useEffect(() => {
    if (state.message) {
      setShowMessage(true);
      const timer = setTimeout(() => {
        setShowMessage(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [state.message, state]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").substring(0, 10);
    setPhone(value);
  };

  const isFormValid = phone.length === 10 && eventDate !== "";

  return (
    <section id="contact" className="px-[5%] py-24 bg-cream">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-[1200px] mx-auto items-center">
        {/* Contact Info */}
        <div>
          <h2 className="font-serif text-[2.5rem] text-deep-brown mb-6">
            Đặt Hàng Ngay Hôm Nay
          </h2>
          <p className="text-[#666] leading-[1.8] mb-8">
            Hãy để chúng tôi góp phần làm ngày đặc biệt của bé thêm trọn vẹn.
            Điền form bên cạnh hoặc liên hệ trực tiếp, chúng tôi sẽ phản hồi
            trong vòng 2 giờ!
          </p>
          <ul className="list-none">
            {contactDetails.map((detail, index) => (
              <li
                key={index}
                className="flex items-center gap-4 py-4 border-b border-warm-brown/10 last:border-b-0"
              >
                <div className="w-[45px] h-[45px] bg-white rounded-full flex items-center justify-center text-xl shadow-[0_4px_15px_rgba(139,69,19,0.1)]">
                  {detail.icon}
                </div>
                <div>
                  <strong className="block text-deep-brown">{detail.title}</strong>
                  <span className="text-[#666]">{detail.value}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-12 rounded-[25px] shadow-[0_20px_60px_rgba(139,69,19,0.1)]">
          <h3 className="font-serif text-2xl text-deep-brown mb-2">
            Nhận Báo Giá Miễn Phí
          </h3>
          <p className="text-[#888] text-sm mb-8">
            Phản hồi trong vòng 2 giờ làm việc
          </p>

          <form action={formAction} className="space-y-6">
            {/* Phone */}
            <div>
              <label className="block mb-2 text-deep-brown font-medium text-sm">
                Số điện thoại <span className="text-error-red">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="0909123456"
                required
                className={`w-full px-5 py-4 border-2 rounded-xl font-sans text-base transition-all duration-300 bg-[#fafafa] focus:outline-none focus:bg-white focus:border-terracotta focus:shadow-[0_0_0_4px_rgba(198,123,92,0.1)] ${
                  state.errors?.phone
                    ? "border-error-red bg-red-50"
                    : phone.length === 10
                    ? "border-success-green bg-green-50"
                    : "border-[#eee]"
                }`}
              />
              {state.errors?.phone && (
                <span className="text-error-red text-sm mt-2 block">
                  {state.errors.phone}
                </span>
              )}
            </div>

            {/* Event Date */}
            <div>
              <label className="block mb-2 text-deep-brown font-medium text-sm">
                Ngày tổ chức dự kiến <span className="text-error-red">*</span>
              </label>
              <input
                type="date"
                name="eventDate"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                min={minDate}
                required
                className={`w-full px-5 py-4 border-2 rounded-xl font-sans text-base transition-all duration-300 bg-[#fafafa] focus:outline-none focus:bg-white focus:border-terracotta focus:shadow-[0_0_0_4px_rgba(198,123,92,0.1)] ${
                  state.errors?.eventDate
                    ? "border-error-red bg-red-50"
                    : eventDate
                    ? "border-success-green bg-green-50"
                    : "border-[#eee]"
                }`}
              />
              {state.errors?.eventDate && (
                <span className="text-error-red text-sm mt-2 block">
                  {state.errors.eventDate}
                </span>
              )}
            </div>

            {/* Notes */}
            <div>
              <label className="block mb-2 text-deep-brown font-medium text-sm">
                Ghi chú thêm
              </label>
              <textarea
                name="notes"
                rows={3}
                placeholder="Ví dụ: Muốn thêm bánh bao, in tên bé..."
                className="w-full px-5 py-4 border-2 border-[#eee] rounded-xl font-sans text-base transition-all duration-300 bg-[#fafafa] focus:outline-none focus:bg-white focus:border-terracotta focus:shadow-[0_0_0_4px_rgba(198,123,92,0.1)] resize-none"
              />
            </div>

            {/* Thông báo thành công/lỗi - tự ẩn sau 5 giây */}
            {showMessage && state.message && (
              <div
                className={`p-4 rounded-xl text-sm transition-opacity duration-300 ${
                  state.success
                    ? "bg-green-50 text-success-green border border-success-green"
                    : "bg-red-50 text-error-red border border-error-red"
                }`}
              >
                {state.message}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isFormValid || isPending}
              className="w-full py-5 bg-gradient-to-br from-terracotta to-warm-brown text-white border-none rounded-xl font-sans text-base font-semibold cursor-pointer transition-all duration-300 disabled:bg-[#ccc] disabled:cursor-not-allowed disabled:opacity-60 enabled:hover:-translate-y-[3px] enabled:hover:shadow-[0_10px_30px_rgba(198,123,92,0.4)]"
            >
              {isPending ? "Đang gửi..." : "Gửi Yêu Cầu Báo Giá →"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
