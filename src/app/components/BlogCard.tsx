// src/app/components/BlogCard.tsx
import React from 'react';
import Link from 'next/link';
import { BlogPost } from '@/content/blog-posts';

type Props = {
  post: BlogPost;
};

const BlogCard: React.FC<Props> = ({ post }) => {
  return (
    <div className="border rounded-lg p-5 hover:shadow-md transition">
      <h2 className="text-xl font-semibold text-gray-800 mb-1">
        <Link href={`/blog/${post.slug}`} className="hover:underline">{post.title}</Link>
      </h2>
      <p className="text-sm text-gray-500 mb-2">{post.date}</p>
      <p className="text-gray-700 text-sm">{post.summary}</p>
    </div>
  );
};

export default BlogCard;
