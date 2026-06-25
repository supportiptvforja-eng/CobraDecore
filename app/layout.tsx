import type { Metadata } from "next";
import { Tajawal } from "next/font/google"; // استيراد الخط
import "./globals.css";

// إعداد خط Tajawal
const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  display: "swap", // يضمن ظهور نص احتياطي حتى يكتمل تحميل الخط
});

export const metadata: Metadata = {
  title: "Cobra Decor | كوبرا ديكور",
  description: "عالم من الأناقة والتصميم الداخلي",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      {/* 
          1. أضفنا tajawal.className ليكون الخط هو الافتراضي للموقع.
          2. أبقينا على كلاساتك min-h-full و flex-col.
      */}
      <body className={`${tajawal.className} min-h-screen flex flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}