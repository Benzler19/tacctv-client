import "./globals.css";
import { Inter } from "next/font/google";
import AuthProvider from "./context/AuthProvider";
import Paperbase from "@/component/layout/Paperbase";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL('https://127.0.0.1:3000'),
  title: "Smart E-Panel",
  description: "Smart E-Panel",
  openGraph: {
    title: "Smart E-Panel",
    description: "Smart E-Panel",
    // url: "https://127.0.0.1:3000",
    siteName: "Smart E-Panel",
    images: [
      {
        url: "https://www.thaiakitech.com/wp-content/uploads/2022/11/THAI-AKITECH-PRO-LIGHT-NO-TEXT.svg",
        width: 800,
        height: 600,
      },
      {
        url: "https://www.thaiakitech.com/wp-content/uploads/2022/11/THAI-AKITECH-PRO-LIGHT-NO-TEXT.svg",
        width: 1800,
        height: 1600,
        alt: "thaiakitech",
      },
    ],
    // locale: "en-US",
    // type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/img/logo.png" />
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <Paperbase>{children}</Paperbase>
        </AuthProvider>
      </body>
    </html>
  );
}
