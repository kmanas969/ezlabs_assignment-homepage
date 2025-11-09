import localFont from "next/font/local";
import "./globals.css";

// 🧩 Local variable fonts (Geist)
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

// 🌐 Add metadata for SEO
export const metadata = {
  title: "V Films | Varnan – Where Stories Find Their Voice",
  description:
    "Varnan is where stories find their voice and form — Films, Brands, and Art by V Films.",
};

// 🌸 Root Layout
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Font: Playfair Display */}
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#fff7f4] text-gray-900`}
        style={{ fontFamily: "var(--font-geist-sans)" }}
      >
        {children}
      </body>
    </html>
  );
}
