"use server";

export interface ContactFormState {
  success: boolean;
  message: string;
  errors?: {
    phone?: string;
    eventDate?: string;
  };
}

function getVietnamDateAndTime(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const ngày = date.toLocaleDateString("vi-VN", options);
  const giờ = date.toLocaleTimeString("vi-VN");
  return `${ngày} lúc ${giờ}`;
}

function getVietnamDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("vi-VN", options);
}

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const phone = formData.get("phone") as string;
  const eventDate = formData.get("eventDate") as string;
  const notes = formData.get("notes") as string;

  const errors: ContactFormState["errors"] = {};

  if (!phone || !/^[0-9]{10}$/.test(phone)) {
    errors.phone = "Vui lòng nhập đúng 10 chữ số";
  }

  // Kiểm tra ngày (phải trong tương lai)
  if (!eventDate) {
    errors.eventDate = "Vui lòng chọn ngày tổ chức";
  } else {
    const selectedDate = new Date(eventDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate <= today) {
      errors.eventDate = "Vui lòng chọn ngày trong tương lai";
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Vui lòng kiểm tra lại thông tin",
      errors,
    };
  }

  // Chuẩn bị tin nhắn gửi Telegram
  const orderDate = getVietnamDateAndTime(new Date());
  const formattedEventDate = getVietnamDate(new Date(eventDate));

  const message =
    `*Form mới gửi về*\n` +
    `Ngày tạo đơn: ${orderDate}\n` +
    `Số điện thoại: ${phone}\n` +
    `Ngày tổ chức: ${formattedEventDate}\n` +
    `Ghi chú: ${notes || "Không có"}`;

  // Gửi đến Telegram
  const CHAT_ID = Number(process.env.CHAT_ID?.trim());
  const BOT_KEY = process.env.BOTKEY;
  const TELEGRAM_URL = `https://api.telegram.org/bot${BOT_KEY}/sendMessage`;
  try {
    const response = await fetch(TELEGRAM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: "Markdown",
      }),
    });

    if (!response.ok) {
      throw new Error("Gửi tin nhắn thất bại");
    }

    return {
      success: true,
      message: "Đã gửi thành công! Chúng tôi sẽ liên hệ với bạn trong vòng 2 giờ.",
    };
  } catch {
    return {
      success: false,
      message: "Có lỗi xảy ra. Vui lòng thử lại hoặc liên hệ trực tiếp qua hotline.",
    };
  }
}
