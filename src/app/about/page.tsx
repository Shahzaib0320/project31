// src/app/about/page.tsx

const AboutPage = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 space-y-16">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-green-700 mb-2">About ProBlog</h1>
        <p className="text-gray-600 text-lg">
          A developer-focused blog built with love, clean code, and modern tech.
        </p>
      </div>

      {/* Image + Text Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <img
          src="/about.jpg"
          alt="About us"
          className="w-full rounded-lg shadow-md"
        />
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">Our Mission</h2>
          <p className="text-gray-700">
            ProBlog was created to empower developers by sharing clean, concise, and up-to-date tutorials and articles.
            We believe in open knowledge, and every line of code here is written with the intent to teach, not just show.
          </p>
          <p className="text-gray-700">
            Built using <strong>Next.js 15</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS</strong>,
            this blog itself is a learning tool for modern web dev practices.
          </p>
        </div>
      </div>

      {/* Timeline / Highlights */}
      <div className="space-y-8">
        <h2 className="text-2xl font-semibold text-center text-blue-700">Highlights</h2>
        <ul className="space-y-4">
          <li className="border-l-4 border-blue-500 pl-4">
            <span className="font-medium">2025:</span> ProBlog launched with the goal of helping devs master the App Router in Next.js 15.
          </li>
          <li className="border-l-4 border-blue-500 pl-4">
            <span className="font-medium">+1000</span> developers subscribed to our weekly newsletter in the first 3 months.
          </li>
          <li className="border-l-4 border-blue-500 pl-4">
            <span className="font-medium">Open source:</span> We open-sourced our codebase to help others learn.
          </li>
        </ul>
      </div>

      {/* Optional: Team / Values */}
      <div className="bg-gray-50 p-8 rounded-lg shadow-inner text-center space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">What We Stand For</h2>
        <p className="text-gray-700">
          ✨ Simplicity, 💡 Clarity, 🤝 Community.
        </p>
        <p className="text-gray-600 text-sm">
          We don’t use flashy animations or bloated frameworks — just clean content that works.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
