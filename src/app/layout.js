import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: "Barira Aurangzaib | AI/ML Engineer & Full-Stack Developer",
  description:
    "Computer Science student passionate about building practical AI/ML systems and scalable full-stack web applications.",
  openGraph: {
    title: "Barira Aurangzaib | AI/ML Engineer",
    description: "Showcasing projects in AI, NLP, and Full-Stack Web Development.",
    url: "https://yourportfolio.com",
    siteName: "Barira Aurangzaib's Portfolio",
    images: [
      {
        url: "https://yourportfolio.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Portfolio Preview Image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="light"
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
