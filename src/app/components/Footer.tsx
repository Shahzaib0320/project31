// src/app/components/Footer.tsx
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-red-300 border-t mt-16">
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-600">
        {/* Left */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800">ProBlog</h3>
          <p className="mt-2">
            A modern developer blog built with Next.js 15, Tailwind CSS, and TypeScript.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Quick Links</h4>
          <ul className="space-y-1">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/blog" className="hover:underline">Blog</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Contact</h4>
          <p>Email: contact@problog.com</p>
          <p>Location: Karachi, Pakistan</p>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 py-4 border-t">
        © {new Date().getFullYear()} ProBlog. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
