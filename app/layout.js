import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Lenny Elizabeth Jacob — Portfolio",
  description:
    "Full-Stack Developer & Storyteller — personal portfolio of Lenny Elizabeth Jacob.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
