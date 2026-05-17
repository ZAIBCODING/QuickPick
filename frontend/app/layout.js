import "./globals.css";

export const metadata = {
  title: "QuickPick",
  description: "Find a few good food spots nearby without endless scrolling.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
