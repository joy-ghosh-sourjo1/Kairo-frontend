import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Noto_Sans,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { AuthProvider } from "@/lib/auth/authProvider";
import { ThemeProvider } from "@/components/theme-provider";
import QueryProvider from "@/lib/queryProvider";
const playfairDisplayHeading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "3S Softech Ltd. — Task Management Product",
    template: "%s | 3S Softech Ltd.",
  },
  description:
    "A focused, lightweight task management product by 3S Softech Ltd. Delegate priorities, track deadlines, and verify completion — taking technology forward.",
  applicationName: "3S Softech Ltd. Task Management",
  authors: [{ name: "3S Softech Ltd." }],
  creator: "3S Softech Ltd.",
  publisher: "3S Softech Ltd.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/3s-icon.png", type: "image/png" },
    ],
    apple: [{ url: "/3s-icon.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "3S Softech Ltd.",
    title: "3S Softech Ltd. — Task Management Product",
    description:
      "A focused, lightweight task management product by 3S Softech Ltd. Delegate priorities, track deadlines, and verify completion.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "3S Softech Ltd. — Taking Technology Forward",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "3S Softech Ltd. — Task Management Product",
    description:
      "A focused task management product by 3S Softech Ltd. — Taking Technology Forward.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        notoSans.variable,
        playfairDisplayHeading.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          <ThemeProvider>
            <AuthProvider>{children}</AuthProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
