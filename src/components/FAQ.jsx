export default function FAQ() {
  const faqs = [
    { q: "Is skill swapping absolutely free?", a: "Yes, the core protocol is purely reciprocal. You exchange your valuable time and expert support to gain training." },
    { q: "How is session safety and quality guaranteed?", a: "We feature review frameworks, GitHub skill verification, and reporting protocols to build high platform integrity." },
    { q: "What if I am a complete beginner?", a: "No worries! If you have basics down, you can teach fundamental skills or assist with community tech tasks." }
  ];

  return (
    <section className="py-20 bg-slate-950 border-b border-slate-900">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-6 bg-slate-900/30 border border-slate-900 rounded-xl">
              <h4 className="text-base font-bold text-slate-200 mb-2">{faq.q}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}