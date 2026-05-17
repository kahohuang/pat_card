import "./globals.css";

export const metadata = {
  title: "沐爪 PawSpa | 宠物洗护店",
  description: "沐爪 PawSpa 宠物洗护、皮毛护理与造型修剪预约页面",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
