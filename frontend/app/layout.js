import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://your-domain.com"),

  title: {
    default: "QuickPick | Find Food Faster",
    template: "%s | QuickPick",
  },

  description:
    "QuickPick helps you find a few good food spots nearby without scrolling endlessly. Search by cuisine, location, price, rating, and distance.",

  keywords: [
    "restaurants",
    "food finder",
    "restaurant search",
    "places to eat",
    "nearby restaurants",
    "QuickPick",
  ],

  openGraph: {
    title: "QuickPick | Find Food Faster",
    description:
      "Find a few good food spots nearby without scrolling endlessly.",
    url: "/",
    siteName: "QuickPick",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "QuickPick | Find Food Faster",
    description:
      "Find a few good food spots nearby without scrolling endlessly.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
