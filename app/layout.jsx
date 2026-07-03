import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rhythia Skin Studio",
  description: "Create and export custom skins for Rhythia directly from your browser.",
  keywords: ["Rhythia", "skin", "studio", "custom skins", "fan tool"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rhythia Skin Studio",
    description: "Create and export custom skins for Rhythia directly from your browser.",
    url: siteUrl,
    siteName: "Rhythia Skin Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rhythia Skin Studio",
    description: "Create and export custom skins for Rhythia directly from your browser.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full bg-black">
      <body className="h-full font-sans antialiased text-[#f5f5f7] bg-black selection:bg-white/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}