// src/app/blog/[slug]/page.tsx
import { blogPosts } from '@/content/blog-posts';
import { notFound } from 'next/navigation';

type Props = {
  params: { slug: string };
};

const BlogDetailPage = ({ params }: Props) => {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) return notFound();

  return (
    <article className="prose lg:prose-xl mx-auto">
      <h1>{post.title}</h1>
      <p className="text-sm text-gray-500">{post.date}</p>
      <div className="mt-4 whitespace-pre-wrap">{post.content}</div>
    </article>
  );
};

export default BlogDetailPage;
