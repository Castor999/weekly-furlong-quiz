import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Weekly Furlong Quiz",
  description: "A free daily horse racing quiz for every racing fan."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB"><body>{children}</body></html>;
}
