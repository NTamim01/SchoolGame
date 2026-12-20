import "@fontsource-variable/plus-jakarta-sans";
import "./style.css";
export const metadata = { title: "LearnVerse • Play. Explore. Learn. Grow." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
