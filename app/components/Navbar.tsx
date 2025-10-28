import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-100 border-b">
      <h1 className="text-xl font-bold">ShopEase</h1>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/about">About</Link>
      </div>
    </nav>
  );
}
