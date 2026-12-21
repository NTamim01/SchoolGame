import "@fontsource-variable/space-grotesk";
import "./style.css";
import "./editorial.css";
import "@fontsource-variable/plus-jakarta-sans";

export const metadata = { title: "SchoolGame • Play. Explore. Learn. Grow." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
