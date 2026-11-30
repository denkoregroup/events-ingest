import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events Ingest",
  description: "Shared events data and admin for the Denkore shore sites.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
