import Link from "next/link";

export default function Header() {
  return (
    <header style={{ background: "black", color: "white", padding: "10px" }}>
      <h2>Internship App</h2>
      <nav>
        <Link href="/" style={{ marginRight: "10px", color: "white" }}>Home</Link>
        <Link href="/about" style={{ marginRight: "10px", color: "white" }}>About</Link>
        <Link href="/contact" style={{ color: "white" }}>Contact</Link>
      </nav>
    </header>
  );
}