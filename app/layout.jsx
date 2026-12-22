import "./globals.css";

const title = "Jeet Padia — Freelance React & Next.js Developer";

export const metadata = {
  title,
  icons: { icon: "/favicon.ico" },
  description:
    "Jeet Padia is a freelance React and Next.js developer helping startups and agencies fix bugs, ship frontend features, and automate workflows.",
  openGraph: {
    type: "website",
    title,
    description:
      "Focused bug fixes, frontend development and automation for startups and digital agencies.",
  },
  twitter: { card: "summary" },
};

export const viewport = { themeColor: "#111d22" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
