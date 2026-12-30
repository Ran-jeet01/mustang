import "../src/index.css";

export const metadata = {
  title: "Mustang — Protein + Caffeine",
  description:
    "Explore six flavors of Mustang lactose-free milk. Each can packs 20g of protein and a kick of caffeine.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}