// src/app/contact/page.tsx

const ContactPage = () => {
  return (
    <section className="max-w-5xl mx-auto space-y-12">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-purple-700 mb-2">Contact Us</h1>
        <p className="text-gray-600 text-lg">We’d love to hear from you. Fill out the form or reach us directly.</p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">📍 Office</h2>
            <p className="text-gray-600">123 Tech Street, Karachi, Pakistan</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">📧 Email</h2>
            <p className="text-blue-600 underline">contact@problog.com</p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">📞 Phone</h2>
            <p className="text-gray-600">+92 300 1234567</p>
          </div>
        </div>

        {/* Contact Form (static) */}
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="meeroffical789@gmail.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea
              rows={4}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Your message..."
              required
            />
          </div>

          <button
            type="submit"
            className="bg-purple-700 text-white px-6 py-2 rounded hover:bg-purple-800 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactPage;
