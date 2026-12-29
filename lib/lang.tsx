"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { me } from "@/lib/data";

export type Lang = "en" | "vi";

// English text on the left, Vietnamese on the right. Add new lines here.
const vi: Record<string, string> = {
  "Work": "Dự án",
  "Chat on Zalo": "Nhắn tin Zalo",
  "Professional and fast work": "Làm việc chuyên nghiệp và nhanh chóng",
  "I take care of the whole process through until your site is up and working": "Bảo đảm tất cả quá trình đến lúc dùng được",
  "Design first, pay later": "Thiết kế trước, trả tiền sau",
  "Years experience": "Năm kinh nghiệm",
  "Projects": "Dự án",
  "Clients": "Khách hàng",
  "See my work": "Xem dự án của tôi",
  "Need a website for your business?": "Bạn cần website cho doanh nghiệp?",
  "Contact": "Liên hệ",
  "About": "Giới thiệu",
  "Selected work": "Sản phẩm tiêu biểu",
  "See all work": "Xem tất cả dự án",
  "Website designer": "Thiết kế website",
  "Full-stack developer": "Lập trình viên full-stack",
  "Open to new projects": "Sẵn sàng nhận dự án mới",
  "Your photo here": "Ảnh của bạn",
  "Live site": "Đang hoạt động",
  "Link coming soon": "Sắp có liên kết",
  "Visit live site": "Xem website",
  "Coming Soon": "Sắp ra mắt",
  "Website": "Website",
  "Website, Class schedule": "Website, Lịch học",
  [me.about]: me.aboutVi,
  [me.role]: "Thiết kế và phát triển website cho doanh nghiệp.",
  "Interior Design Studio": "Studio thiết kế nội thất",
  "MMA academy, Hanoi": "Học viện MMA, Hà Nội",
  "English Academy, Hanoi": "Trung tâm Anh ngữ, Hà Nội",
  "A minimalist digital showcase for an interior design studio, combining elegant typography, immersive visuals and thoughtful layouts to bring its creative vision to life.": "Website tối giản giới thiệu một studio thiết kế nội thất, kết hợp kiểu chữ thanh lịch, hình ảnh sống động và bố cục tinh tế để thể hiện tầm nhìn sáng tạo.",
  "A bold website for a Hanoi MMA, BJJ and Muay Thai academy, with programs, pricing, a class schedule and a free-trial sign-up.": "Website mạnh mẽ cho học viện MMA, BJJ và Muay Thai tại Hà Nội, gồm chương trình tập, học phí, lịch học và đăng ký tập thử miễn phí.",
  "A modern website for a Hanoi-based English academy, showcasing its courses, class schedules and learning programs, with clear pricing and an easy free-trial registration experience.": "Website hiện đại cho một trung tâm Anh ngữ tại Hà Nội, giới thiệu khóa học, lịch học và chương trình đào tạo, với học phí rõ ràng và đăng ký học thử dễ dàng.",
};

const Ctx = createContext({ lang: "en" as Lang, setLang: (_: Lang) => {}, t: (s: string) => s });
export const useLang = () => useContext(Ctx);
export function T({ children }: { children: string }) { return <>{useLang().t(children)}</>; }

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "vi") set("vi"); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { set(l); try { localStorage.setItem("lang", l); } catch {} };
  const t = (s: string) => (lang === "vi" ? vi[s] ?? s : s);
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}