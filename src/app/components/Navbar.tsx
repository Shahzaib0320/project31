// src/app/components/Navbar.tsx
import Link from 'next/link';

const Navbar = () => {
  return (
    <header className="bg-gray-900 text-white sticky top-0 z-50 shadow">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Shahzaib Hassan
        </Link>
        <div className="space-x-6 text-sm font-medium">
          <Link href="/" className="hover:text-yellow-400">Home</Link>
          <Link href="/blog" className="hover:text-yellow-400">Blog</Link>
          <Link href="/about" className="hover:text-yellow-400">About</Link>
          <Link href="/contact" className="hover:text-yellow-400">Contact</Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
