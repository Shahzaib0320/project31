// src/content/blog-posts.ts

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  date: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'nextjs-app-router',
    title: 'Mastering the Next.js 15 App Router',
    summary: 'Learn how to use the powerful new App Router in Next.js 15.',
    content: `# Next.js App Router\n\nThe App Router in Next.js 15 allows you to create file-based routes using the \`app/\` directory...`,
    date: '2025-09-10',
  },
  {
    slug: 'typescript-tips',
    title: 'Top 5 TypeScript Tips for Beginners',
    summary: 'Boost your productivity and avoid common TS mistakes.',
    content: `# TypeScript Tips\n\nTypeScript improves JavaScript with type safety. Here are some useful tips...`,
    date: '2025-09-08',
  },
  {
    slug: 'tailwind-layouts',
    title: 'Beautiful Layouts with Tailwind CSS',
    summary: 'Design professional UIs faster using Tailwind’s utility classes.',
    content: `# Tailwind Layouts\n\nTailwind CSS lets you build layouts quickly without writing custom CSS...`,
    date: '2025-09-05',
  },
];
