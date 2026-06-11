import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Premium Developer Portfolio",
  description: "Crafting modern, high-performance web experiences with clean code and advanced animations.",
  robots: "index, follow",
  openGraph: {
    title: "Premium Developer Portfolio",
    description: "Crafting modern, high-performance web experiences with clean code and advanced animations.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${jetbrains.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {/* Main developer grid pattern background */}
          <div className="fixed inset-0 grid-bg pointer-events-none -z-10" />
          
          {/* Ambient Glows */}
          <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />
          <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" style={{ animationDelay: "1.5s" }} />

          {/* Navigation Bar */}
          <Navbar />

          {/* Main Layout Area */}
          <main className="flex-grow flex flex-col pt-16">
            {children}
          </main>

          {/* Footer Component */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
