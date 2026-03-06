import type { Metadata } from "next";
import { Space_Grotesk, Anton } from "next/font/google";
import { ThemeProvider } from "./providers";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });
const anton = Anton({ weight: "400", subsets: ["latin"], variable: '--font-anton' });

export const metadata: Metadata = {
  title: "Pratham Portfolio | Illustrator, Designer & Animator",
  description: "Portfolio of Aditya Mahale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.className} ${anton.variable} antialiased selection:bg-brand selection:text-white`}>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          themes={['light', 'dark', 'purple', 'green', 'orange']}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
