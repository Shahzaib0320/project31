// src/app/page.tsx
import { blogPosts } from '@/content/blog-posts';
import BlogCard from './components/BlogCard';
import Link from 'next/link';

const HomePage = () => {
  return (
    <div className="space-y-24">

      {/* ✅ Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center text-center text-white">
        <img
          src="/blog.webp"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="relative z-10 px-4">
          <h1 className="text-5xl font-bold mb-4">ProBlog — Code. Learn. Repeat.</h1>
          <p className="text-lg mb-6">A developer-first blog with tutorials, tips, and clean code examples.</p>
          <Link href="/blog" className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded text-white font-semibold transition">
            Explore Blog
          </Link>
        </div>
        <div className="absolute inset-0 bg-black opacity-40"></div>
      </section>

      {/* ✅ Featured Articles */}
      <section className="container mx-auto px-4 space-y-8">
        <h2 className="text-3xl font-bold text-blue-700 text-center">Featured Articles</h2>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="text-center">
          <Link href="/blog" className="text-blue-600 hover:underline font-medium">View all articles →</Link>
        </div>
      </section>

      {/* ✅ About Preview Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-3xl font-bold text-green-700">Who We Are</h2>
          <p className="text-gray-700 text-lg">
            We’re a team of developers and educators who believe in clean, practical, and accessible learning for everyone.
          </p>
          <Link href="/about" className="text-green-600 hover:underline font-medium">
            Learn more about us →
          </Link>
        </div>
      </section>

      {/* ✅ Latest from Blog */}
      <section className="container mx-auto px-4 space-y-8">
        <h2 className="text-3xl font-bold text-purple-700 text-center">Latest from the Blog</h2>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
          {blogPosts.slice(0, 4).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
