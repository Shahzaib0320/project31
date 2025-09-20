// src/app/blog/page.tsx
import BlogCard from '../components/BlogCard';
import { blogPosts } from '@/content/blog-posts';

const BlogPage = () => {
  return (
    <section>
      <h1 className="text-4xl font-bold mb-6 text-center text-blue-700">Our Blog</h1>
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
};

export default BlogPage;
