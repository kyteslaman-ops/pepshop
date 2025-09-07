
import "./globals.css";
import Link from "next/link";
export const metadata = { title: "The PepSQuad — Crypto-only Shop", description: "Simple crypto-only storefront" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <Link href="/">The PepSQuad</Link>
            <nav style={{display:'flex',gap:16}}>
              <Link href="/">Shop</Link>
              <Link href="/cart">Cart</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container small">© {new Date().getFullYear()} The PepSQuad. Research Use Only.</div>
        </footer>
      </body>
    </html>
  );
}
