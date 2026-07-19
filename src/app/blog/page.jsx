import Link from 'next/link';

export default function BlogPage() {
  const blogs = [
    {
      id: 1,
      category: "AI & Tech",
      date: "July 18, 2026",
      title: "How Groq AI is Changing the Fast-Inference Game",
      excerpt: "Discover how the combination of Llama 3 models and Groq LPU inference engines drops AI response times down to sheer milliseconds.",
      readTime: "3 min read"
    },
    {
      id: 2,
      category: "Frontend",
      date: "July 15, 2026",
      title: "Mastering Tailwind CSS Layouts for Mobile-First Design",
      excerpt: "Deep dive into leveraging Flexbox, CSS Grid, and responsive breakpoints to guarantee flawless mobile experiences with minimal code.",
      readTime: "5 min read"
    },
    {
      id: 3,
      category: "Community",
      date: "July 10, 2026",
      title: "The Power of Peer-to-Peer Learning in Tech",
      excerpt: "Why exchanging engineering skills with a peer peer-to-peer accelerates your real-world problem-solving abilities 3x faster than studying solo.",
      readTime: "4 min read"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 text-white my-12 animate-fadeIn">
      {/* Header */}
      <div className="mb-12 border-b border-gray-800 pb-8">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-3">
          Synapse Insights
        </h1>
        <p className="text-gray-400 text-sm">Stay ahead with our latest updates on engineering, modern web technologies, and AI integrations.</p>
      </div>

      {/* Featured Blog Layout */}
      <div className="bg-gradient-to-r from-gray-950 to-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 mb-10 shadow-lg hover:border-blue-500/40 transition-all group">
        <div className="flex items-center gap-3 mb-3">
          <span className="bg-cyan-500/10 text-cyan-400 text-xs px-2.5 py-1 rounded-full font-medium border border-cyan-500/20">
            Featured Post
          </span>
          <span className="text-gray-500 text-xs">July 18, 2026</span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-gray-100 mb-3 group-hover:text-cyan-400 transition-colors">
          Building Synapse: Integrating LLMs into Next.js App Router
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-3xl">
          A practical architectural guide on deploying lightning-fast AI features using Next.js route handlers and serverless structures while securely managing configuration limits.
        </p>
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-xs">6 min read</span>
          <button className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
            Read Article <span>→</span>
          </button>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <div key={blog.id} className="bg-gray-900/40 border border-gray-800/80 rounded-xl p-5 flex flex-col justify-between hover:bg-gray-900/70 transition-all shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-blue-400 uppercase tracking-wider">
                  {blog.category}
                </span>
                <span className="text-gray-500 text-xs">{blog.date}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-200 mb-2 line-clamp-2 hover:text-blue-400 transition-colors">
                {blog.title}
              </h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-4 line-clamp-3">
                {blog.excerpt}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-gray-800/60 pt-3 mt-2">
              <span className="text-gray-500 text-xs">{blog.readTime}</span>
              <button className="text-xs font-bold text-blue-400 hover:text-blue-300">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}