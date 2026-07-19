import Link from 'next/link';

export default function AboutPage() {
  const features = [
    {
      icon: "🗺️",
      title: "AI Roadmap Generator",
      desc: "Custom learning paths driven by Groq AI, making it effortless to master complex technical skills step-by-step."
    },
    {
      icon: "📝",
      title: "AI Interview Prep",
      desc: "Generate real-time interview questions and ideal answers tailored to your target difficulty level to test your readiness."
    },
    {
      icon: "🤝",
      title: "Peer-to-Peer Exchange",
      desc: "Connect directly with other developers and designers to share knowledge, collaborate on projects, and swap skills."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 text-white my-12 animate-fadeIn">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
          About Synapse
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Synapse is a modern skill-exchange platform where cutting-edge AI technology meets human collaboration to accelerate your learning journey.
        </p>
      </div>

      {/* Mission Section */}
      <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl mb-16 shadow-xl backdrop-blur-sm">
        <h2 className="text-2xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
          🚀 Our Mission
        </h2>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed">
          Our mission is to build a vibrant global community where knowledge sharing knows no boundaries. Whether you want to teach frontend development and UI design or trade your expertise for backend architecture, Synapse makes the exchange seamless—all backed by ultra-fast AI integrations.
        </p>
      </div>

      {/* Features Grid */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-center text-gray-200 mb-10">
          What Makes Synapse Special?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div key={index} className="bg-gray-950 border border-gray-800/60 p-6 rounded-xl hover:border-cyan-500/50 transition-all group shadow-md">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-200 mb-2 group-hover:text-cyan-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 p-8 rounded-2xl shadow-2xl">
        <h3 className="text-xl md:text-2xl font-bold mb-3">Ready to accelerate your growth?</h3>
        <p className="text-gray-400 text-sm mb-6">Explore our AI tools today and transform the way you master new technologies.</p>
        <Link 
          href="/ai-tools" 
          className="inline-block px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold rounded-lg transition-all transform hover:-translate-y-0.5 shadow-lg shadow-cyan-500/20"
        >
          Explore AI Hub ⚡
        </Link>
      </div>
    </div>
  );
}