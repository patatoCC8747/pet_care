import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "绒绒宠物洗护 | 温柔专业的宠物美容店",
  description: "为猫咪和狗狗提供洗澡、修剪、护理、造型与皮毛管理。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
