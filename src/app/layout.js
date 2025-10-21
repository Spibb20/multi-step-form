import "./globals.css";

export const metadata = {
  title: "Multi Step Form",
  description: "A simple multi-step form with client-side validation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
